import { MessageSquare, FileText, Sparkles, Bot } from 'lucide-react';

export function AIPreview() {
  return (
    <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-black dark:bg-white border-r border-border">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-start px-12 text-white dark:text-black">
        <div className="max-w-lg">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 border border-border rounded-lg bg-white dark:bg-black">
              <Bot className="w-5 h-5" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">AI PDF Reader</h1>
          </div>
          
          <p className="text-lg mb-10 text-muted-foreground leading-relaxed">
            Chat with your PDFs using advanced AI. Upload documents and get instant answers to your questions.
          </p>

          {/* Feature cards */}
          <div className="space-y-3 mb-10">
            <div className="flex items-start gap-4 p-4 border border-border rounded-lg bg-white dark:bg-black">
              <div className="p-2 border border-border rounded-md">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-sm">Upload & Analyze</h3>
                <p className="text-sm text-muted-foreground">Upload any PDF and let AI extract key information</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 border border-border rounded-lg bg-white dark:bg-black">
              <div className="p-2 border border-border rounded-md">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-sm">Ask Questions</h3>
                <p className="text-sm text-muted-foreground">Get instant answers about your documents</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 border border-border rounded-lg bg-white dark:bg-black">
              <div className="p-2 border border-border rounded-md">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-sm">Smart Insights</h3>
                <p className="text-sm text-muted-foreground">AI-powered summaries and analysis</p>
              </div>
            </div>
          </div>

          {/* Chat preview */}
          <div className="mt-8 p-6 border border-border rounded-lg bg-white dark:bg-black">
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full border border-border bg-black dark:bg-white flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white dark:text-black" />
                </div>
                <div className="flex-1 border border-border rounded-lg p-3 bg-muted/50">
                  <p className="text-sm">What are the main points in this document?</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full border border-border bg-muted flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-semibold">U</span>
                </div>
                <div className="flex-1 border border-border rounded-lg p-3 bg-muted/50">
                  <p className="text-sm text-muted-foreground">The document covers three key areas: methodology, results, and conclusions...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

