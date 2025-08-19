
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/Card';
import { Button } from '../components/Button';
import { Textarea } from '../components/Textarea';
import { Spinner } from '../components/Spinner';
import { generateDocument } from '../services/geminiService';
import { DocumentType } from '../types';
import { ICONS } from '../constants';

const Documents: React.FC = () => {
    const [docType, setDocType] = useState<DocumentType>(DocumentType.LETTER);
    const [keyPoints, setKeyPoints] = useState('');
    const [generatedDoc, setGeneratedDoc] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!keyPoints.trim()) {
            setError('Please enter some key points for the document.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setGeneratedDoc('');

        try {
            const result = await generateDocument(docType, keyPoints);
            setGeneratedDoc(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>AI Document Generator</CardTitle>
                    <CardDescription>Select a document type, provide the key points, and let ISAAC write it for you.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <label className="text-sm font-medium">Document Type</label>
                        <select
                            value={docType}
                            onChange={(e) => setDocType(e.target.value as DocumentType)}
                            className="mt-1 flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {Object.values(DocumentType).map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="text-sm font-medium">Key Points</label>
                        <Textarea
                            placeholder={`- Recipient: John Doe, CEO of Acme Corp.\n- Purpose: Formal complaint about faulty product (Model X)\n- Desired Outcome: Full refund and apology`}
                            className="mt-1 min-h-[150px]"
                            value={keyPoints}
                            onChange={(e) => setKeyPoints(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>
                    <Button onClick={handleGenerate} disabled={isLoading}>
                         {isLoading ? <Spinner size="sm" /> : <div className="flex items-center"><ICONS.SPARKLES className="w-4 h-4 mr-2"/>Generate Document</div>}
                    </Button>
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                </CardContent>
            </Card>

            {(isLoading || generatedDoc) && (
                 <Card>
                    <CardHeader>
                        <CardTitle>Generated Document</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                             <div className="flex justify-center items-center h-full min-h-[300px]">
                                <Spinner />
                            </div>
                        ) : (
                            <div className="prose prose-sm max-w-none rounded-md border bg-muted p-4 whitespace-pre-wrap font-mono">
                                {generatedDoc}
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

export default Documents;
