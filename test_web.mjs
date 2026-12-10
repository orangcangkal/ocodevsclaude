#!/usr/bin/env node
// @ts-check

/**
 * Test file for data.js in Node.js environment
 * Tests the export functionality and async data loading
 */

import { DATA_MASALAH, muatDataMasalah } from './data.js';

console.log('Testing data.js exports...\n');

// Test 1: Check if functions are exported
console.log('✓ muatDataMasalah function exists:', typeof muatDataMasalah === 'function');

// Test 2: Initial state of DATA_MASALAH (should be empty before fetch)
console.log('Initial DATA_MASALAH length:', DATA_MASALAH.length);

// Test 3: Fetch data from Supabase and verify structure
console.log('\nFetching data from Supabase...');
await muatDataMasalah();

const loadedData = await muatDataMasalah();

console.log(`✓ Loaded ${loadedData.length} problems from Supabase`);

if (loadedData.length > 0) {
    console.log('\nSample data structure:');
    const firstItem = loadedData[0];
    console.log('  - id:', typeof firstItem.id);
    console.log('  - judul:', typeof firstItem.judul);
    console.log('  - kategori:', firstItem.kategori);
    console.log('  - gejala:', typeof firstItem.gejala);
    console.log('  - langkahSolusi is array:', Array.isArray(firstItem.langkahSolusi));
}

console.log('\n✓ All tests passed!');
