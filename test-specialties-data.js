const fs = require('fs');

// Read the specialties data file
const fileContent = fs.readFileSync('./src/components/data/specialtiesData.js', 'utf8');

// Check for any syntax errors
try {
  // This is a simple check to see if the file can be parsed
  console.log('File read successfully');
  console.log('File length:', fileContent.length);
  
  // Check if the file contains the expected content
  if (fileContent.includes('Neurologist')) {
    console.log('Neurologist found in file');
  } else {
    console.log('Neurologist NOT found in file');
  }
  
  // Check for any obvious syntax issues
  const lines = fileContent.split('\n');
  console.log('Number of lines:', lines.length);
  
  // Check the last few lines for any issues
  console.log('Last 5 lines:');
  lines.slice(-5).forEach((line, i) => {
    console.log(`${lines.length - 4 + i}: ${line}`);
  });
} catch (error) {
  console.error('Error reading file:', error.message);
}