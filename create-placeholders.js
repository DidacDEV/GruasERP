const { createCanvas, loadImage } = require('canvas');
const fs = require('fs');
const path = require('path');

const createPlaceholder = (text, width, height, filename) => {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  
  // Background color
  ctx.fillStyle = '#cccccc';
  ctx.fillRect(0, 0, width, height);
  
  // Text
  ctx.fillStyle = '#666666';
  ctx.font = 'bold 24px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  // Split text into lines if needed
  const lines = text.split('\n');
  const lineHeight = 30;
  const startY = (height - (lines.length * lineHeight)) / 2 + lineHeight;
  
  lines.forEach((line, index) => {
    ctx.fillText(line, width / 2, startY + (index * lineHeight));
  });
  
  // Add border
  ctx.strokeStyle = '#999999';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, width, height);
  
  const buffer = canvas.toBuffer('image/jpeg');
  fs.writeFileSync(path.join('/c/Users/didac/Desktop/GruasERP/frontend/public', filename), buffer);
  console.log(`Created ${filename}`);
};

// Create the placeholder images
createPlaceholder('Camión de Grúa\nDisponible pronto', 400, 300, 'placeholder-truck.jpg');
createPlaceholder('Propietario\nDisponible pronto', 400, 300, 'placeholder-owner.jpg');
createPlaceholder('Equipo\nDisponible pronto', 400, 300, 'placeholder-team.jpg');
createPlaceholder('Taller\nDisponible pronto', 400, 300, 'placeholder-workshop.jpg');
createPlaceholder('Comunidad\nDisponible pronto', 400, 300, 'placeholder-community.jpg');
createPlaceholder('Carretera\nDisponible pronto', 400, 300, 'placeholder-road.jpg');

console.log('All placeholder images created!');
