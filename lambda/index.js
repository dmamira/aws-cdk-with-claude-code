// Claude Codeさんに書いてもらったHello World handler
exports.handler = async(event) => {
    console.log('event:', JSON.stringify(event));

    return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            message: 'Hello from Claude Code + CDK!',
            bucket: process.env.BUCKET_NAME,
        timestamp: new Date().toISOString(),
        }),
    };
};