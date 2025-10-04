const express = require('express');
const { execFile } = require('child_process');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Render 环境下的 Pandoc 路径
const PANDOC_PATH = process.env.RENDER
    ? path.join(__dirname, 'usr/bin/pandoc')
    : 'pandoc';

// 中间件
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static('public'));

// 临时文件目录
const tempDir = path.join(__dirname, 'temp');
if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
}

// 转换 Markdown 到 Word
app.post('/convert', async (req, res) => {
    const { markdown } = req.body;

    if (!markdown) {
        return res.status(400).json({ error: 'Markdown 内容不能为空' });
    }

    // 生成唯一文件名
    const timestamp = Date.now();
    const mdFile = path.join(tempDir, `${timestamp}.md`);
    const docxFile = path.join(tempDir, `${timestamp}.docx`);

    try {
        // 写入 Markdown 文件
        fs.writeFileSync(mdFile, markdown, 'utf8');

        // 使用 execFile 代替 exec，避免命令注入
        execFile(PANDOC_PATH, [mdFile, '-o', docxFile], (error, stdout, stderr) => {
            if (error) {
                console.error('转换错误:', error);
                // 清理临时文件
                if (fs.existsSync(mdFile)) fs.unlinkSync(mdFile);
                return res.status(500).json({
                    error: 'Markdown 转换失败，请检查格式或稍后重试'
                });
            }

            // 发送文件
            res.download(docxFile, 'document.docx', (err) => {
                // 清理临时文件
                if (fs.existsSync(mdFile)) fs.unlinkSync(mdFile);
                if (fs.existsSync(docxFile)) fs.unlinkSync(docxFile);

                if (err) {
                    console.error('文件下载错误:', err);
                }
            });
        });
    } catch (err) {
        console.error('服务器错误:', err);
        // 清理临时文件
        if (fs.existsSync(mdFile)) fs.unlinkSync(mdFile);
        if (fs.existsSync(docxFile)) fs.unlinkSync(docxFile);
        res.status(500).json({ error: '服务器内部错误', details: err.message });
    }
});

// 健康检查
app.get('/health', (req, res) => {
    // 检查 Pandoc 是否可用
    execFile(PANDOC_PATH, ['--version'], (error) => {
        if (error) {
            return res.status(500).json({
                status: 'unhealthy',
                pandoc: false
            });
        }
        res.json({ status: 'healthy', pandoc: true });
    });
});

app.listen(PORT, () => {
    console.log(`========================================`);
    console.log(`服务器已启动: http://localhost:${PORT}`);
    console.log(`========================================`);
    console.log(`请在浏览器中访问上述地址`);
    console.log(`========================================`);
});
