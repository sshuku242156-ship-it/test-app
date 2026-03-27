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
        // これはシンプルな例なので、基本的なパターンで色付け
        let colored = text;
        if (lowerText.includes("i call")) {
            colored = colored.replace(/I/g, '<span style="color: red;">I</span>');
            colored = colored.replace(/call/g, '<span style="color: yellow;">call</span>');
            colored = colored.replace(/him/g, '<span style="color: green;">him</span>');
            colored = colored.replace(/Ken/g, '<span style="color: blue;">Ken</span>');
        }

        // thatの解析
        if (lowerText.includes("that")) {
            if (lowerText.match(/\bthink that\b|\bsay that\b|\bknow that\b/)) {
                result.thatAnalysis = {
                    type: "接続詞",
                    explanation: "thatは接続詞です。",
                    clause: text.match(/that (.+)/)[1],
                };
                // that節を紫で塗る
                const clauseMatch = text.match(/that (.+)/);
                if (clauseMatch) {
                    colored = colored.replace(clauseMatch[1], `<span style="color: purple;">${clauseMatch[1]}</span>`);
                }
            } else if (lowerText.match(/\ba .+ that .+/)) {
                result.thatAnalysis = {
                    type: "関係代名詞",
                    explanation: "thatは関係代名詞です。",
                    antecedent: text.match(/(.+) that/)[1].trim(),
                    clause: text.match(/that (.+)/)[1],
                };
                // that節を紫で塗る
                const clauseMatch = text.match(/that (.+)/);
                if (clauseMatch) {
                    colored = colored.replace(clauseMatch[1], `<span style="color: purple;">${clauseMatch[1]}</span>`);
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
                            <div className="flex-shrink-0">
                                <svg
                                    className="h-5 w-5 text-red-400"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                                    エラー
                                </h3>
                                <div className="mt-2 text-sm text-red-700 dark:text-red-300">
                                    {error}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {success && (
                    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg
                                    className="h-5 w-5 text-green-400"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <h3 className="text-sm font-medium text-green-800 dark:text-green-200">
                                    成功
                                </h3>
                                <div className="mt-2 text-sm text-green-700 dark:text-green-300">
                                    {success}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* 問題文 */}
                <div>
                    <label
                        htmlFor="question"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                        問題文 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        id="question"
                        name="question"
                        rows={3}
                        value={formData.question}
                        onChange={handleChange}
                        required
                        className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="問題文を入力してください"
                    />
                </div>

                {/* 正解 */}
                <div>
                    <label
                        htmlFor="correct_answer"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                        正解 <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        id="correct_answer"
                        name="correct_answer"
                        value={formData.correct_answer}
                        onChange={handleChange}
                        required
                        className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="正解を入力してください"
                    />
                </div>

                {/* カテゴリと難易度 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label
                            htmlFor="category"
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                        >
                            カテゴリ
                        </label>
                        <select
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                        >
                            <option value="英語">英語</option>
                            <option value="数学">数学</option>
                            <option value="国語">国語</option>
                            <option value="理科">理科</option>
                            <option value="社会">社会</option>
                        </select>
                    </div>
                    <div>
                        <label
                            htmlFor="difficulty"
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                        >
                            難易度
                        </label>
                        <select
                            id="difficulty"
                            name="difficulty"
                            value={formData.difficulty}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                        >
                            <option value="easy">簡単</option>
                            <option value="medium">普通</option>
                            <option value="hard">難しい</option>
                        </select>
                    </div>
                </div>

                {/* 送信ボタン */}
                <div className="flex justify-end space-x-4">
                    <button
                        type="button"
                        onClick={() => router.push("/")}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        キャンセル
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <div className="flex items-center">
                                <svg
                                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    ></circle>
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    ></path>
                                </svg>
                                作成中...
                            </div>
                        ) : (
                            "クイズを作成"
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
