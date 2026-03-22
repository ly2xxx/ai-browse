import * as vscode from 'vscode';

let browserPanel: vscode.WebviewPanel | undefined;
let currentUrl: string = '';

export function activate(context: vscode.ExtensionContext) {
    console.log('AI Browse extension activated!');

    // Register commands
    context.subscriptions.push(
        vscode.commands.registerCommand('ai-browse.openBrowser', () => {
            createBrowserPanel(context);
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ai-browse.navigateTo', async () => {
            const url = await vscode.window.showInputBox({
                prompt: 'Enter URL to navigate',
                placeHolder: 'https://example.com',
                value: currentUrl || 'https://'
            });
            
            if (url && browserPanel) {
                navigateToUrl(url);
            } else if (url) {
                createBrowserPanel(context, url);
            }
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ai-browse.getPageContent', async () => {
            if (!browserPanel) {
                vscode.window.showWarningMessage('No browser panel open. Open browser first.');
                return;
            }

            const content = await getPageContent();
            
            // Create a new document with the content for AI to see
            const doc = await vscode.workspace.openTextDocument({
                content: `# Page Content from: ${currentUrl}\n\n${content}`,
                language: 'markdown'
            });
            
            await vscode.window.showTextDocument(doc, { preview: false });
            vscode.window.showInformationMessage('Page content extracted! AI assistants can now see it.');
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ai-browse.fillForm', async () => {
            if (!browserPanel) {
                vscode.window.showWarningMessage('No browser panel open.');
                return;
            }

            vscode.window.showInformationMessage(
                'Form auto-fill: Ask your AI assistant (Copilot/Claude) to fill the form using page content!'
            );
            
            // Get form fields
            browserPanel.webview.postMessage({ command: 'getFormFields' });
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ai-browse.draftEmail', async () => {
            const prompt = await vscode.window.showInputBox({
                prompt: 'What email do you want to draft?',
                placeHolder: 'e.g., Reply to customer inquiry about pricing'
            });

            if (prompt) {
                // Create a draft template for AI to complete
                const template = `# Email Draft Request\n\nPrompt: ${prompt}\n\n---\n\nDRAFT EMAIL BELOW (AI: Please complete this):\n\nSubject: \n\nDear [Name],\n\n\n\nBest regards,\n[Your name]`;
                
                const doc = await vscode.workspace.openTextDocument({
                    content: template,
                    language: 'markdown'
                });
                
                await vscode.window.showTextDocument(doc);
                vscode.window.showInformationMessage('Ask your AI assistant to complete the email draft!');
            }
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ai-browse.extractData', async () => {
            if (!browserPanel) {
                vscode.window.showWarningMessage('No browser panel open.');
                return;
            }

            const content = await getPageContent();
            
            const doc = await vscode.workspace.openTextDocument({
                content: `# Extracted Data from: ${currentUrl}\n\n${content}\n\n---\n\n# Instructions for AI\n\nPlease extract structured data from the above content in JSON format.\nIdentify: tables, lists, key information, contact details, etc.`,
                language: 'markdown'
            });
            
            await vscode.window.showTextDocument(doc);
            vscode.window.showInformationMessage('Ask AI to extract structured data!');
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('ai-browse.summarizePage', async () => {
            if (!browserPanel) {
                vscode.window.showWarningMessage('No browser panel open.');
                return;
            }

            const content = await getPageContent();
            
            const doc = await vscode.workspace.openTextDocument({
                content: `# Summarize This Page\n\nURL: ${currentUrl}\n\n---\n\n${content}\n\n---\n\n# AI: Please provide a concise summary of the above content`,
                language: 'markdown'
            });
            
            await vscode.window.showTextDocument(doc);
            vscode.window.showInformationMessage('Ask AI to summarize the page!');
        })
    );
}

function createBrowserPanel(context: vscode.ExtensionContext, url?: string) {
    const config = vscode.workspace.getConfiguration('ai-browse');
    const defaultUrl = url || config.get<string>('defaultUrl') || 'https://www.google.com';

    if (browserPanel) {
        browserPanel.reveal(vscode.ViewColumn.Two);
        if (url) {
            navigateToUrl(url);
        }
        return;
    }

    browserPanel = vscode.window.createWebviewPanel(
        'aiBrowser',
        'AI Browser',
        vscode.ViewColumn.Two,
        {
            enableScripts: true,
            retainContextWhenHidden: true,
            enableFindWidget: true
        }
    );

    browserPanel.iconPath = vscode.Uri.parse('$(globe)');
    
    currentUrl = defaultUrl;
    browserPanel.webview.html = getBrowserHtml(defaultUrl);

    // Handle messages from webview
    browserPanel.webview.onDidReceiveMessage(
        message => {
            switch (message.command) {
                case 'navigate':
                    currentUrl = message.url;
                    browserPanel!.title = `AI Browser - ${new URL(currentUrl).hostname}`;
                    break;
                case 'pageContent':
                    // Store page content for AI access
                    vscode.workspace.openTextDocument({
                        content: message.content
                    });
                    break;
                case 'formFields':
                    vscode.window.showInformationMessage(
                        `Found ${message.fields.length} form fields. Ask AI to fill them!`
                    );
                    break;
            }
        },
        undefined,
        context.subscriptions
    );

    browserPanel.onDidDispose(
        () => {
            browserPanel = undefined;
        },
        null,
        context.subscriptions
    );
}

function navigateToUrl(url: string) {
    if (!browserPanel) {
        return;
    }

    currentUrl = url;
    browserPanel.title = `AI Browser - ${new URL(url).hostname}`;
    browserPanel.webview.postMessage({ command: 'navigate', url: url });
}

async function getPageContent(): Promise<string> {
    if (!browserPanel) {
        return '';
    }

    return new Promise((resolve) => {
        const listener = browserPanel!.webview.onDidReceiveMessage(message => {
            if (message.command === 'pageContent') {
                listener.dispose();
                resolve(message.content);
            }
        });

        browserPanel!.webview.postMessage({ command: 'getContent' });

        // Timeout after 5 seconds
        setTimeout(() => {
            listener.dispose();
            resolve('Failed to get page content');
        }, 5000);
    });
}

function getBrowserHtml(initialUrl: string): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Browser</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            height: 100vh;
            display: flex;
            flex-direction: column;
            background: var(--vscode-editor-background);
            color: var(--vscode-editor-foreground);
        }
        .toolbar {
            display: flex;
            align-items: center;
            padding: 8px;
            background: var(--vscode-sideBar-background);
            border-bottom: 1px solid var(--vscode-panel-border);
            gap: 8px;
        }
        .toolbar button {
            padding: 6px 12px;
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
        }
        .toolbar button:hover {
            background: var(--vscode-button-hoverBackground);
        }
        .toolbar input {
            flex: 1;
            padding: 6px 12px;
            background: var(--vscode-input-background);
            color: var(--vscode-input-foreground);
            border: 1px solid var(--vscode-input-border);
            border-radius: 4px;
            font-size: 14px;
        }
        .toolbar input:focus {
            outline: none;
            border-color: var(--vscode-focusBorder);
        }
        .ai-actions {
            display: flex;
            gap: 4px;
            padding: 8px;
            background: var(--vscode-editor-background);
            border-bottom: 1px solid var(--vscode-panel-border);
            flex-wrap: wrap;
        }
        .ai-actions button {
            padding: 4px 10px;
            background: var(--vscode-button-secondaryBackground);
            color: var(--vscode-button-secondaryForeground);
            border: 1px solid var(--vscode-button-border);
            border-radius: 3px;
            cursor: pointer;
            font-size: 12px;
        }
        .ai-actions button:hover {
            background: var(--vscode-button-secondaryHoverBackground);
        }
        #browser-frame {
            flex: 1;
            width: 100%;
            border: none;
            background: white;
        }
        .status-bar {
            padding: 4px 8px;
            background: var(--vscode-statusBar-background);
            color: var(--vscode-statusBar-foreground);
            font-size: 12px;
            border-top: 1px solid var(--vscode-panel-border);
        }
        .ai-badge {
            position: fixed;
            top: 50px;
            right: 10px;
            background: var(--vscode-badge-background);
            color: var(--vscode-badge-foreground);
            padding: 6px 12px;
            border-radius: 12px;
            font-size: 11px;
            font-weight: 600;
            z-index: 1000;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        }
    </style>
</head>
<body>
    <div class="ai-badge">🤖 AI-Enabled</div>
    
    <div class="toolbar">
        <button onclick="goBack()" title="Back">←</button>
        <button onclick="goForward()" title="Forward">→</button>
        <button onclick="reload()" title="Reload">⟳</button>
        <input 
            type="text" 
            id="url-bar" 
            value="${initialUrl}"
            placeholder="Enter URL..."
            onkeypress="handleUrlKeypress(event)"
        />
        <button onclick="navigate()">Go</button>
    </div>

    <div class="ai-actions">
        <button onclick="aiGetContent()">📄 Get Content for AI</button>
        <button onclick="aiSummarize()">📝 Summarize Page</button>
        <button onclick="aiExtractData()">🔍 Extract Data</button>
        <button onclick="aiFillForm()">✍️ AI Fill Form</button>
        <button onclick="aiDraftEmail()">✉️ Draft Email</button>
    </div>

    <iframe id="browser-frame" src="${initialUrl}"></iframe>

    <div class="status-bar">
        <span id="status">Ready • AI assistance available</span>
    </div>

    <script>
        const vscode = acquireVsCodeApi();
        const frame = document.getElementById('browser-frame');
        const urlBar = document.getElementById('url-bar');
        const status = document.getElementById('status');

        let history = ['${initialUrl}'];
        let historyIndex = 0;

        // Update URL bar when frame navigates
        frame.addEventListener('load', () => {
            try {
                const currentUrl = frame.contentWindow.location.href;
                urlBar.value = currentUrl;
                updateStatus('Page loaded');
                
                // Notify extension of navigation
                vscode.postMessage({
                    command: 'navigate',
                    url: currentUrl
                });
            } catch (e) {
                // Cross-origin - can't access frame URL
                updateStatus('External page loaded (limited access due to CORS)');
            }
        });

        function navigate() {
            const url = urlBar.value;
            if (!url.startsWith('http://') && !url.startsWith('https://')) {
                urlBar.value = 'https://' + url;
            }
            frame.src = urlBar.value;
            history.push(urlBar.value);
            historyIndex = history.length - 1;
            updateStatus('Navigating...');
        }

        function goBack() {
            if (historyIndex > 0) {
                historyIndex--;
                frame.src = history[historyIndex];
                urlBar.value = history[historyIndex];
            }
        }

        function goForward() {
            if (historyIndex < history.length - 1) {
                historyIndex++;
                frame.src = history[historyIndex];
                urlBar.value = history[historyIndex];
            }
        }

        function reload() {
            frame.src = frame.src;
            updateStatus('Reloading...');
        }

        function handleUrlKeypress(event) {
            if (event.key === 'Enter') {
                navigate();
            }
        }

        function updateStatus(message) {
            status.textContent = message;
        }

        // AI Integration Functions
        function aiGetContent() {
            try {
                const doc = frame.contentDocument || frame.contentWindow.document;
                const content = extractPageContent(doc);
                
                vscode.postMessage({
                    command: 'pageContent',
                    content: content
                });
                
                updateStatus('✓ Page content sent to AI');
            } catch (e) {
                updateStatus('⚠ Cannot access page content (CORS restriction)');
                vscode.postMessage({
                    command: 'pageContent',
                    content: 'Error: Cannot access cross-origin content. Try a different page or use Developer Tools.'
                });
            }
        }

        function extractPageContent(doc) {
            // Remove scripts, styles, and other non-content elements
            const clone = doc.body.cloneNode(true);
            const scripts = clone.querySelectorAll('script, style, noscript');
            scripts.forEach(el => el.remove());
            
            // Get text content
            let text = clone.textContent || clone.innerText || '';
            
            // Clean up whitespace
            text = text.replace(/\\s+/g, ' ').trim();
            
            // Add metadata
            const title = doc.title || 'Untitled';
            const url = doc.location?.href || 'Unknown';
            
            return \`Title: \${title}\\nURL: \${url}\\n\\n\${text}\`;
        }

        function aiSummarize() {
            aiGetContent();
            updateStatus('AI: Summarizing page...');
        }

        function aiExtractData() {
            try {
                const doc = frame.contentDocument || frame.contentWindow.document;
                
                // Extract tables
                const tables = Array.from(doc.querySelectorAll('table')).map(t => t.outerHTML);
                
                // Extract lists
                const lists = Array.from(doc.querySelectorAll('ul, ol')).map(l => l.outerHTML);
                
                const content = \`Tables:\\n\${tables.join('\\n')}\\n\\nLists:\\n\${lists.join('\\n')}\`;
                
                vscode.postMessage({
                    command: 'pageContent',
                    content: content
                });
                
                updateStatus('✓ Data extracted for AI');
            } catch (e) {
                updateStatus('⚠ Cannot extract data (CORS)');
            }
        }

        function aiFillForm() {
            try {
                const doc = frame.contentDocument || frame.contentWindow.document;
                const forms = doc.querySelectorAll('form');
                const fields = [];
                
                forms.forEach(form => {
                    const inputs = form.querySelectorAll('input, textarea, select');
                    inputs.forEach(input => {
                        fields.push({
                            name: input.name || input.id,
                            type: input.type,
                            placeholder: input.placeholder,
                            value: input.value,
                            required: input.required
                        });
                    });
                });
                
                vscode.postMessage({
                    command: 'formFields',
                    fields: fields
                });
                
                updateStatus(\`Found \${fields.length} form fields\`);
            } catch (e) {
                updateStatus('⚠ Cannot access form (CORS)');
            }
        }

        function aiDraftEmail() {
            updateStatus('AI: Opening email draft assistant...');
            vscode.postMessage({
                command: 'draftEmail'
            });
        }

        // Listen for messages from extension
        window.addEventListener('message', event => {
            const message = event.data;
            
            switch (message.command) {
                case 'navigate':
                    frame.src = message.url;
                    urlBar.value = message.url;
                    break;
                case 'getContent':
                    aiGetContent();
                    break;
                case 'getFormFields':
                    aiFillForm();
                    break;
            }
        });

        // Initial status
        updateStatus('Ready • AI Browser active');
    </script>
</body>
</html>`;
}

export function deactivate() {
    if (browserPanel) {
        browserPanel.dispose();
    }
}
