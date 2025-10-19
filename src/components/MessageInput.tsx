import { useState } from "react";

type Props = {
    onSendMessage: (text: string) => void;
}
export const MessageInput = ({ onSendMessage } : Props) => {
    const [input, setInput] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSendMessage(input);
        setInput("");
    }

    return (
        <form onSubmit={handleSubmit} className="flex gap-2">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-1 focus:ring-grey-100"

            />
            <button
                type="submit"
                className="bg-black text-white px-4 py-2 rounded-full"
            >
                Send
            </button>
        
        </form>
    )

}