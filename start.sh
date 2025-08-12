#!/bin/bash

# VisionLine管理平台启动脚本
echo "🚀 启动VisionLine管理平台..."

# 检查Node.js版本
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
echo "📦 当前Node.js版本: $(node --version)"

# 设置环境变量解决OpenSSL兼容性问题
if [ "$NODE_VERSION" -ge "18" ]; then
    echo "⚠️  检测到Node.js 18+，设置OpenSSL兼容性环境变量..."
    export NODE_OPTIONS="--openssl-legacy-provider"
    echo "✅ 环境变量已设置: NODE_OPTIONS=$NODE_OPTIONS"
else
    echo "✅ Node.js版本兼容，无需设置特殊环境变量"
fi

# 检查依赖是否安装
if [ ! -d "node_modules" ]; then
    echo "📥 安装项目依赖..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败，请检查网络连接和npm配置"
        exit 1
    fi
    echo "✅ 依赖安装完成"
else
    echo "✅ 依赖已安装"
fi

# 启动开发服务器
echo "🌐 启动开发服务器..."
echo "📍 访问地址: http://localhost:8000"
echo "📍 概览页面: http://localhost:8000/dashboard"
echo "📍 开户记录: http://localhost:8000/account/records"
echo "📍 开户申请: http://localhost:8000/account/application"
echo ""
echo "按 Ctrl+C 停止服务器"
echo ""

npm run dev
