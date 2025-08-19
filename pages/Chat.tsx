
import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { Card, CardContent } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

const initialMessages: ChatMessage[] = [
    { id: '1', sender: 'team_member_1', name: 'Alice', avatar: 'A', text: 'Hey team, what\'s the status on the Q3 campaign launch?', timestamp: '10:30 AM' },
    { id: '2', sender: 'team_member_2', name: 'Bob', avatar: 'B', text: 'I\'ve just pushed the final assets to the drive. We should be good to go.', timestamp: '10:31 AM' },
    { id: '3', sender: 'user', name: 'You', avatar: 'Y', text: 'Great, thanks Bob. I\'ll review them now.', timestamp: '10:32 AM' },
];


const Chat: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const message: ChatMessage = {
            id: (messages.length + 1).toString(),
            sender: 'user',
            name: 'You',
            avatar: 'Y',
            text: newMessage,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages([...messages, message]);
        setNewMessage('');
    };

    return (
        <Card className="h-full flex flex-col">
            <CardContent className="p-0 flex-1 flex flex-col">
                <div className="flex-1 p-6 space-y-4 overflow-y-auto">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold ${msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                                {msg.avatar}
                            </div>
                            <div className={`p-3 rounded-lg max-w-xs ${msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                <p className="text-sm font-bold">{msg.name}</p>
                                <p className="text-sm">{msg.text}</p>
                                <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{msg.timestamp}</p>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
                <div className="p-4 border-t border-border bg-background">
                    <form onSubmit={handleSendMessage} className="flex gap-2">
                        <Input
                            placeholder="Type your message..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                        />
                        <Button type="submit">Send</Button>
                    </form>
                </div>
            </CardContent>
        </Card>
    );
};

export default Chat;
