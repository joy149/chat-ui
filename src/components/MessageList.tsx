import type { Message } from "../types/message";
import { MessageBubble } from "./MessageBubble";

type Props = {
    messages: Message[];
}

export const MessageList = ({ messages } : Props) => {
    return (
        <div className="flex flex-col gap-2">
            {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
            ))}
        </div>
    )
}