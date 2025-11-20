import { Loader2, RefreshCw, Send, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useChatWindow } from "@/hooks/use-canvas"
import { cn } from "@/lib/utils"
import type { ChatMessage } from "@/redux/slices/chat"

interface ChatWindowProps {
  generatedUIId: string
  isOpen: boolean
  onClose: () => void
}

export const ChatWindow = ({
  generatedUIId,
  isOpen,
  onClose,
}: ChatWindowProps) => {
  const {
    inputValue,
    setInputValue,
    scrollAreaRef,
    inputRef,
    handleSendMessage,
    handleKeyPress,
    handleClearChat,
    chatState,
  } = useChatWindow(generatedUIId, isOpen)

  if (!isOpen) return null

  return (
    <div
      className={cn(
        "fixed right-5 top-1/2 transform -translate-y-1/2 w-96 h-[600px] backdrop-blur-xl bg-background/95 border shadow-lg border-border rounded-lg z-50 transition-all duration-300 flex flex-col",
        isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      )}>
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <RefreshCw className="w-5 h-5 text-foreground/80" />
          <Label className="text-foreground/80 font-medium">Design Chat</Label>
        </div>
        <div className="flex items-center gap-1">
          {chatState?.messages && chatState.messages.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearChat}
              className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground hover:bg-accent">
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground hover:bg-accent">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <ScrollArea
        ref={scrollAreaRef}
        className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-4">
          {!chatState?.messages || chatState.messages.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              <RefreshCw className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Ask me to redesign this UI!</p>
              <p className="text-xs mt-1 opacity-75">
                I can change colors, layout, style, content, and more.
              </p>
            </div>
          ) : (
            chatState.messages.map((message: ChatMessage) => (
              <div
                key={message.id}
                className={cn(
                  "flex",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}>
                <div
                  className={cn(
                    "max-w-[85%] rounded-lg px-3 py-2 text-sm",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-accent text-foreground border border-border"
                  )}>
                  <div className="whitespace-pre-wrap">{message.content}</div>
                  <div
                    className={cn(
                      "text-xs mt-1 opacity-70 flex items-center gap-1",
                      message.role === "user"
                        ? "text-primary-foreground/80"
                        : "text-muted-foreground"
                    )}>
                    {message.isStreaming && (
                      <Loader2
                        size={10}
                        className="animate-spin"
                      />
                    )}
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t border-border">
        <div className="space-y-3">
          <div className="flex gap-2">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Describe how you want to redesign this UI..."
              disabled={chatState?.isStreaming}
              className="flex-1 bg-background border-border text-foreground placeholder:text-muted-foreground"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || chatState?.isStreaming}
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground">
              {chatState?.isStreaming ? (
                <Loader2
                  size={16}
                  className="animate-spin"
                />
              ) : (
                <Send size={16} />
              )}
            </Button>
          </div>
          <div className="text-xs text-muted-foreground text-center">
            Type your redesign request and press Enter
          </div>
        </div>
      </div>
    </div>
  )
}
