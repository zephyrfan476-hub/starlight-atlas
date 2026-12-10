// =============================================================================
// Starlight Atlas 2.5 — Pure-JS Offline EXIF GPS & Capture Date Parser (iPhone Ready)
// =============================================================================
(function (global) {
  'use strict';

  function readAscii(view, offset, length) {
    let out = '';
    for (let i = 0; i < length; i++) {
      if (offset + i >= view.byteLength) break;
      const code = view.getUint8(offset + i);
      if (code === 0) break;
      out += String.fromCharCode(code);
    }
    return out;
  }

  function readRational(view, offset, littleEndian) {
    if (offset + 8 > view.byteLength) return 0;
    const num = view.getUint32(offset, littleEndian);
    const den = view.getUint32(offset + 4, littleEndian);
    return den ? num / den : 0;
  }

  function parseExifDateToMonth(str) {
    // EXIF format: "YYYY:MM:DD HH:MM:SS"
    if (!str) return '';
    const m = String(str).match(/(\d{4})[:\-](\d{2})[:\-](\d{2})/);
    if (!m) return '';
    const yr = Number(m[1]), mo = Number(m[2]);
    if (yr < 1990 || yr > 2100 || mo < 1 || mo > 12) return '';
    return `${m[1]}-${m[2]}`;
  }

  function parseIFD(view, tiffStart, ifdOffset, littleEndian) {
    const tags = {};
    const base = tiffStart + ifdOffset;
    if (base + 2 > view.byteLength) return tags;
    const count = view.getUint16(base, littleEndian);
    for (let i = 0; i < count; i++) {
      const entry = base + 2 + i * 12;
      if (entry + 12 > view.byteLength) break;
      const tag = view.getUint16(entry, littleEndian);
      const type = view.getUint16(entry + 2, littleEndian);
      const numValues = view.getUint32(entry + 4, littleEndian);
      const valOffsetField = entry + 8;

      if (type === 2) {
        // ASCII
        const strOffset = numValues <= 4 ? valOffsetField : tiffStart + view.getUint32(valOffsetField, littleEndian);
        tags[tag] = readAscii(view, strOffset, numValues).trim();
      } else if (type === 3 && numValues === 1) {
        // SHORT
        tags[tag] = view.getUint16(valOffsetField, littleEndian);
      } else if (type === 4 && numValues === 1) {
        // LONG
        tags[tag] = view.getUint32(valOffsetField, littleEndian);
      } else if (type === 5) {
        // RATIONAL (array of numValues uint32/uint32 pairs)
        const rOff = tiffStart + view.getUint32(valOffsetField, littleEndian);
        const arr = [];
        for (let k = 0; k < Math.min(numValues, 6); k++) {
          arr.push(readRational(view, rOff + k * 8, littleEndian));
        }
        tags[tag] = numValues === 1 ? arr[0] : arr;
      }
    }
    return tags;
  }

  function parseArrayBuffer(buffer) {
    const result = { hasGps: false, lat: null, lng: null, travelDate: '' };
    if (!buffer || buffer.byteLength < 12) return result;
    const view = new DataView(buffer);

    // Must be JPEG SOI (0xFFD8)
    if (view.getUint16(0, false) !== 0xFFD8) return result;

    let offset = 2;
    const len = view.byteLength;
    while (offset + 4 < len) {
      const marker = view.getUint16(offset, false);
      offset += 2;
      // Start of Scan or End of Image -> stop
      if (marker === 0xFFDA || marker === 0xFFD9) break;
      if ((marker & 0xFF00) !== 0xFF00) break;

      const segLen = view.getUint16(offset, false);
      if (segLen < 2 || offset + segLen > len) break;

      if (marker === 0xFFE1 && segLen >= 14) {
        // Check "Exif\0\0"
        if (readAscii(view, offset + 2, 4) === 'Exif') {
          const tiffStart = offset + 8;
          const endian = view.getUint16(tiffStart, false);
          if (endian !== 0x4949 && endian !== 0x4D4D) break;
          const little = endian === 0x4949;
          const ifd0Offset = view.getUint32(tiffStart + 4, little);
          const ifd0 = parseIFD(view, tiffStart, ifd0Offset, little);

          // Try DateTime from IFD0 or DateTimeOriginal from ExifIFD
          let dateStr = ifd0[0x0132] || '';
          if (typeof ifd0[0x8769] === 'number') {
            const exifIfd = parseIFD(view, tiffStart, ifd0[0x8769], little);
            if (exifIfd[0x9003]) dateStr = exifIfd[0x9003];
            else if (exifIfd[0x9004]) dateStr = exifIfd[0x9004];
          }
          result.travelDate = parseExifDateToMonth(dateStr);

          // Parse GPS IFD (0x8825)
          if (typeof ifd0[0x8825] === 'number') {
            const gps = parseIFD(view, tiffStart, ifd0[0x8825], little);
            const latArr = gps[0x0002];
            const lngArr = gps[0x0004];
            const latRef = String(gps[0x0001] || 'N').toUpperCase();
            const lngRef = String(gps[0x0003] || 'E').toUpperCase();
            if (Array.isArray(latArr) && latArr.length >= 3 && Array.isArray(lngArr) && lngArr.length >= 3) {
              let lat = latArr[0] + latArr[1] / 60 + latArr[2] / 3600;
              let lng = lngArr[0] + lngArr[1] / 60 + lngArr[2] / 3600;
              if (latRef === 'S') lat = -lat;
              if (lngRef === 'W') lng = -lng;
              if (
                Number.isFinite(lat) && Number.isFinite(lng) &&
                lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180 &&
                !(Math.abs(lat) < 0.001 && Math.abs(lng) < 0.001)
              ) {
                result.hasGps = true;
                result.lat = Number(lat.toFixed(4));
                result.lng = Number(lng.toFixed(4));
              }
            }
          }
          break;
        }
      }
      offset += segLen;
    }
    return result;
  }

  function parseFile(file) {
    return new Promise((resolve) => {
      if (!file || typeof file.slice !== 'function') {
        resolve({ hasGps: false, lat: null, lng: null, travelDate: '' });
        return;
      }
      // EXIF metadata lives in the first ~256KB of JPEG files
      const head = file.slice(0, Math.min(file.size, 262144));
      const reader = new FileReader();
      reader.onerror = () => resolve({ hasGps: false, lat: null, lng: null, travelDate: '' });
      reader.onload = () => {
        try {
          resolve(parseArrayBuffer(reader.result));
        } catch (_) {
          resolve({ hasGps: false, lat: null, lng: null, travelDate: '' });
        }
      };
      reader.readAsArrayBuffer(head);
    });
  }

  // Match GPS [lng, lat] -> exact Country + nearest known City (with coastal tolerance!)
  function matchGeoLocation(lng, lat, countries, customCitiesByCountry, d3Ref) {
    if (!Number.isFinite(lng) || !Number.isFinite(lat) || !d3Ref) return null;

    // 1. Direct polygon containment check
    let country = null;
    for (const c of countries) {
      if (d3Ref.geoContains(c.feature, [lng, lat])) {
        country = c;
        break;
      }
    }

    // 2. Coastal / island fallback: check nearest curated city within 220 km!
    let bestPreset = null;
    let bestPresetDist = Infinity;
    for (const c of countries) {
      const presets = global.getPresetCities ? global.getPresetCities(c.id, null, null) : [];
      const customs = (customCitiesByCountry && customCitiesByCountry.get(c.id)) || [];
      for (const city of [...presets, ...customs]) {
        const dKm = d3Ref.geoDistance([lng, lat], [city.lng, city.lat]) * 6371;
        if (dKm < bestPresetDist) {
          bestPresetDist = dKm;
          bestPreset = { country: c, city, dKm };
        }
      }
    }

    if (!country && bestPreset && bestPreset.dKm <= 220) {
      country = bestPreset.country;
    }

    // 3. Final fallback: nearest country centroid within 600 km
    if (!country) {
      let bestC = null, bestD = Infinity;
      for (const c of countries) {
        const dKm = d3Ref.geoDistance([lng, lat], c.center) * 6371;
        if (dKm < bestD) { bestD = dKm; bestC = c; }
      }
      if (bestC && bestD <= 600) country = bestC;
    }
    if (!country) return null;

    // 4. Snap to known city in that country if within 95 km
    const presets = global.getPresetCities ? global.getPresetCities(country.id, null, null) : [];
    const customs = (customCitiesByCountry && customCitiesByCountry.get(country.id)) || [];
    let matchedCity = null;
    let minCityKm = Infinity;
    for (const city of [...presets, ...customs]) {
      const dKm = d3Ref.geoDistance([lng, lat], [city.lng, city.lat]) * 6371;
      if (dKm < minCityKm) {
        minCityKm = dKm;
        matchedCity = city;
      }
    }

    if (matchedCity && minCityKm <= 95) {
      return { country, matchedCity, distanceKm: Math.round(minCityKm) };
    }
    return { country, matchedCity: null, distanceKm: null };
  }

  global.ExifGPS = {
    parseArrayBuffer,
    parseFile,
    matchGeoLocation,
  };
})(window);
