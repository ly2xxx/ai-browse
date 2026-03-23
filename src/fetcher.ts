// Simple content fetcher that bypasses CORS
import * as https from 'https';
import * as http from 'http';

export async function fetchPageContent(url: string): Promise<string> {
    return new Promise((resolve, reject) => {
        const lib = url.startsWith('https') ? https : http;
        
        lib.get(url, (res) => {
            let data = '';
            
            res.on('data', (chunk) => {
                data += chunk;
            });
            
            res.on('end', () => {
                // Extract text from HTML (simple version)
                const text = extractText(data);
                resolve(text);
            });
        }).on('error', (err) => {
            reject(err);
        });
    });
}

function extractText(html: string): string {
    // Remove scripts and styles
    let text = html
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, ' ')  // Remove HTML tags
        .replace(/\s+/g, ' ')       // Normalize whitespace
        .trim();
    
    return text;
}
