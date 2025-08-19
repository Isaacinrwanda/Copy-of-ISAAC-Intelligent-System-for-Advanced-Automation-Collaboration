
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/Card';
import { Button } from '../components/Button';
import { Textarea } from '../components/Textarea';
import { Spinner } from '../components/Spinner';
import { summarizeText } from '../services/geminiService';
import { ICONS } from '../constants';

const Notes: React.FC = () => {
    const [notes, setNotes] = useState('');
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSummarize = async () => {
        if (!notes.trim()) {
            setError('Please enter some notes to summarize.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setSummary('');

        try {
            const result = await summarizeText(notes);
            setSummary(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="grid lg:grid-cols-2 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Meeting Notes</CardTitle>
                    <CardDescription>Paste your meeting notes here. ISAAC will create a summary with key takeaways and action items.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col space-y-4">
                    <Textarea
                        placeholder="Paste your raw notes here..."
                        className="min-h-[400px] flex-grow"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        disabled={isLoading}
                    />
                    <Button onClick={handleSummarize} disabled={isLoading} className="self-start">
                        {isLoading ? <Spinner size="sm" /> : <div className="flex items-center"><ICONS.SPARKLES className="w-4 h-4 mr-2"/>Summarize Notes</div>}
                    </Button>
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>AI Summary</CardTitle>
                    <CardDescription>Your generated summary will appear below.</CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading && (
                        <div className="flex justify-center items-center h-full min-h-[400px]">
                            <Spinner />
                        </div>
                    )}
                    {summary && (
                        <div className="prose prose-sm max-w-none rounded-md border bg-muted p-4 min-h-[400px]">
                            {summary.split('\n').map((line, index) => (
                                <p key={index}>{line}</p>
                            ))}
                        </div>
                    )}
                    {!isLoading && !summary && (
                        <div className="flex justify-center items-center h-full min-h-[400px] bg-muted rounded-md">
                            <p className="text-muted-foreground">Waiting for notes to summarize...</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default Notes;
