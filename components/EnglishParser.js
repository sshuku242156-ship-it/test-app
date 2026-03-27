"use client";

import { useState } from "react";

export default function EnglishParser() {
    const [sentence, setSentence] = useState("");
    const [analysis, setAnalysis] = useState(null);

    const analyzeSentence = (text) => {
        const lowerText = text.toLowerCase();
        let result = {
            coloredSentence: text,
            explanations: [],
            thatAnalysis: null,
            whatAnalysis: null,
        };

        // 基本的な色分け（例: I call him Ken.）
        // 主語(I): 赤, 動詞(call): 黄色, 目的語(him): 緑, 補語(Ken): 青
        let colored = text;
        // シンプルな色分け: 最初の単語を主語(赤)、動詞を黄色、目的語を緑、補語を青
        const words = text.split(' ');
        if (words.length >= 4) {
            colored = `<span style="color: red;">${words[0]}</span> <span style="color: yellow;">${words[1]}</span> <span style="color: green;">${words[2]}</span> <span style="color: blue;">${words[3]}</span>${words.slice(4).join(' ')}`;
        }

        // thatの解析
        if (lowerText.includes("that")) {
            // 接続詞: think that, say that, know that, believe that など
            if (lowerText.match(/\b(think|say|know|believe|hope|wish|expect|feel|see|hear|understand|learn|remember|forget|decide|agree|admit|deny|promise|explain|prove|show|tell|write|read) that\b/)) {
                const match = text.match(/that (.+)/);
                if (match) {
                    result.thatAnalysis = {
                        type: "接続詞",
                        explanation: "thatは接続詞です。",
                        clause: match[1],
                    };
                    // that節を紫で塗る
                    colored = colored.replace(match[1], `<span style="color: purple;">${match[1]}</span>`);
                }
            } else if (lowerText.match(/\b(the|a|an|this|that|these|those|my|your|his|her|its|our|their) .+ that .+/)) {
                // 関係代名詞: a cake that I made, the book that he read など
                const match = text.match(/(.+) that (.+)/);
                if (match) {
                    result.thatAnalysis = {
                        type: "関係代名詞",
                        explanation: "thatは関係代名詞です。",
                        antecedent: match[1].trim(),
                        clause: match[2],
                    };
                    // that節を紫で塗る
                    colored = colored.replace(match[2], `<span style="color: purple;">${match[2]}</span>`);
                }
            }
        }

        // whatの解析
        if (lowerText.includes("what")) {
            if (lowerText.match(/^what /i)) {
                result.whatAnalysis = {
                    type: "疑問詞",
                    explanation: "whatは疑問詞です。",
                };
            } else if (lowerText.match(/what is .+ is/i)) {
                result.whatAnalysis = {
                    type: "関係詞",
                    explanation: "whatは関係詞です。",
                };
            }
        }

        result.coloredSentence = colored;
        return result;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (sentence.trim()) {
            const result = analyzeSentence(sentence);
            setAnalysis(result);
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="sentence" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        英文を入力してください
                    </label>
                    <input
                        type="text"
                        id="sentence"
                        value={sentence}
                        onChange={(e) => setSentence(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="例: I think that you want to sleep."
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    解析
                </button>
            </form>

            {analysis && (
                <div className="mt-8 space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">解析結果</h3>
                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">色分けされた英文:</p>
                        <div dangerouslySetInnerHTML={{ __html: analysis.coloredSentence }} />
                    </div>
                    {analysis.thatAnalysis && (
                        <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-md">
                            <p className="text-sm text-purple-700 dark:text-purple-300">{analysis.thatAnalysis.explanation}</p>
                            {analysis.thatAnalysis.type === "接続詞" && (
                                <p className="text-sm text-purple-700 dark:text-purple-300">that-&gt;{analysis.thatAnalysis.clause}</p>
                            )}
                            {analysis.thatAnalysis.type === "関係代名詞" && (
                                <p className="text-sm text-purple-700 dark:text-purple-300">{analysis.thatAnalysis.antecedent} &lt;-{analysis.thatAnalysis.clause}</p>
                            )}
                        </div>
                    )}
                    {analysis.whatAnalysis && (
                        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-md">
                            <p className="text-sm text-blue-700 dark:text-blue-300">{analysis.whatAnalysis.explanation}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
