#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

// Lấy danh sách features từ tham số CLI
const features = process.argv.slice(2);

if (features.length === 0) {
  console.error('⚠️  Vui lòng nhập ít nhất 1 tên feature. Ví dụ:');
  console.error('   node tools/generate-feature.js auth guest workspace');
  process.exit(1);
}

const basePath = path.join(process.cwd(), 'src', 'features');

features.forEach((feature) => {
  const featurePath = path.join(basePath, feature);

  if (fs.existsSync(featurePath)) {
    console.log(`⚠️  Feature "${feature}" đã tồn tại, bỏ qua.`);
    return;
  }

  fs.mkdirSync(featurePath, { recursive: true });

  const subDirs = ['services', 'components', 'hooks', 'redux', 'types'];
  subDirs.forEach((dir) => {
    fs.mkdirSync(path.join(featurePath, dir), { recursive: true });
  });

  // Tạo index.ts mặc định
  fs.writeFileSync(
    path.join(featurePath, 'index.ts'),
    `// ${feature} feature exports\n`
  );

  console.log(`✅ Created feature: ${feature}`);
});

console.log('\n🎉 Done generating features!');