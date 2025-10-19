import type { Message } from "../types/message"

type Props = {
    message: Message;
}

export const MessageBubble = ({ message } : Props) => {
    const isUser = message.sender === 'user';
    const isLoading = message.text === '...';

    return (
        <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-xs p-3 rounded-2xl text-sm ${
          isUser
            ? "bg-gray-500 text-white rounded-br-none"
            : "bg-gray-300 text-gray-800 rounded-bl-none"
        }`}
      >
        {isLoading ? (
          <span style={{ display: 'inline-flex', gap: 4 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', opacity: 0.2, animation: 'dot 1s infinite linear' }} />
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', opacity: 0.2, animation: 'dot 1s infinite linear 0.2s' }} />
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', opacity: 0.2, animation: 'dot 1s infinite linear 0.4s' }} />
            <style>{`@keyframes dot { 0% { opacity: 0.2 } 50% { opacity: 1 } 100% { opacity: 0.2 } }`}</style>
          </span>
        ) : (
          message.text
        )}
      </div>
    </div>
    )
}
