import * as fs from 'fs';
import * as path from 'path';

/**
 * Main script for the make.fun bounty entry "boost-x-qwen"
 * 
 * This script copies the POSTS.json file from the current directory to /output/POSTS.json
 * It handles the following cases:
 * - Creates the /output directory if it doesn't exist
 * - Resolves the POSTS.json path relative to this script's location
 * - Falls back to current working directory if the script-relative path doesn't exist
 * - Provides detailed error messages for different failure scenarios
 */

// Create output directory if it doesn't exist
const outputDir = '/output';
try {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
} catch (error) {
  console.error('Error creating output directory:', error);
  process.exit(1);
}

// Resolve POSTS.json path relative to main.ts location, fallback to current working directory
const currentDir = path.dirname(new URL(import.meta.url).pathname);
const postsJsonPath = path.join(currentDir, 'POSTS.json');

// Check if POSTS.json exists at the resolved path, otherwise try current working directory
let finalPostsJsonPath = postsJsonPath;
if (!fs.existsSync(postsJsonPath)) {
  // Fall back to current working directory
  finalPostsJsonPath = 'POSTS.json';
  if (!fs.existsSync(finalPostsJsonPath)) {
    console.error('Error: POSTS.json not found in either script directory or current working directory');
    process.exit(1);
  }
}

// Read POSTS.json and write to /output/POSTS.json
try {
  const postsContent = fs.readFileSync(finalPostsJsonPath, 'utf8');
  
  // Verify the content is valid JSON before writing
  try {
    JSON.parse(postsContent);
  } catch (parseError) {
    console.error('Error: POSTS.json contains invalid JSON:', parseError);
    process.exit(1);
  }
  
  fs.writeFileSync('/output/POSTS.json', postsContent);
  console.log('Successfully copied POSTS.json to /output/POSTS.json');
} catch (error) {
  console.error('Error copying POSTS.json:', error);
  process.exit(1);
}