export default async function handler(req, res) {
    if (req.method === 'OPTIONS') {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        return res.status(200).end();
    }

    try {
        const form = new FormData();
        // 把前端传来的文件转到新 FormData
        const file = req.body.image || req.files?.image;  // Vercel 处理方式稍有不同
        // 注意：Vercel Serverless 对 multipart 需要特殊处理，这里简化版建议用 Next.js 完整方式

        // 推荐方案：使用 Vercel 的 @vercel/blob 或简单 fetch 转发
        const response = await fetch(`https://my-api.plantnet.org/v2/diseases/identify?api-key=2b10imYwpIAGLH8BX6esVUVBee`, {
            method: 'POST',
            body: req.body,   // 直接转发
        });

        const data = await response.json();
        res.setHeader('Access-Control-Allow-Origin', '*');
        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}