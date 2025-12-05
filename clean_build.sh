#!/bin/bash
echo "===== 1. 强制终止相关进程（java/node/kotlinc）====="
# 终止Windows下的Java/Node/Kotlin进程（兼容Git Bash）
taskkill /f /im java.exe 2>nul
taskkill /f /im node.exe 2>nul
taskkill /f /im kotlinc.exe 2>nul
echo "进程终止完成！"

echo "===== 2. 删除项目依赖和锁文件 ====="
# 删除node_modules和各类锁文件
rm -rf node_modules package-lock.json yarn.lock pnpm-lock.yaml
echo "依赖文件清理完成！"

echo "===== 3. 清理Android构建缓存 ====="
# 进入android目录清理缓存
cd android || exit
rm -rf .gradle build .ninja*
cd ..
echo "Android缓存清理完成！"

echo "===== 4. 清理pnpm缓存（如有） ====="
# 清除pnpm缓存（没有pnpm则跳过）
if command -v pnpm &> /dev/null; then
  pnpm store prune
  echo "pnpm缓存清理完成！"
else
  echo "未安装pnpm，跳过缓存清理！"
fi

echo "===== 所有清理操作完成！====="
echo "接下来执行：npm install && npm run android -- --terminal cmd"