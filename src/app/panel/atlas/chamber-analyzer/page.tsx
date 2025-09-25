// 'use client';
//
// import React, {useEffect, useRef} from 'react';
// // import 'vis-network/styles/vis-network.css';
//
// // --- آیکون‌ها ---
// const SaveIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M2 1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H9.5a1 1 0 0 0-1-1H7.5a1 1 0 0 0-1 1H2zM6.5 2h3a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zM11 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/></svg>;
// const LoadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/><path d="M7.646 1.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 2.707V11.5a.5.5 0 0 1-1 0V2.707L5.354 4.854a.5.5 0 1 1-.708-.708l3-3z"/></svg>;
// const ResetIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z"/><path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z"/></svg>;
//
//
// const APP_ID = 'atlas-echo-chamber-analyzer';
//
// export default function EchoChamberAnalyzerPage() {
//     const networkContainer = useRef<HTMLDivElement>(null);
//
//     const {
//         params,
//         setParams,
//         metrics,
//         isLoading,
//         error,
//         savedStates,
//         selectedState,
//         setSelectedState,
//         generateAndSetNetwork,
//         handleSaveState,
//         handleLoadState,
//         isAuthenticated,
//     } = useAtlas(APP_ID);
//
//     useEffect(() => {
//         generateAndSetNetwork();
//     }, []);
//
//     useEffect(() => {
//         if (networkContainer.current && params.simulationData) {
//             const { nodes, edges } = params.simulationData;
//             const data = { nodes, edges };
//             const options = {
//                 nodes: {
//                     shape: 'dot',
//                     size: 12,
//                     font: { size: 10, color: 'var(--text-secondary)' },
//                     borderWidth: 1,
//                 },
//                 edges: {
//                     width: 0.5,
//                     color: { color: 'var(--border-color)', highlight: 'var(--primary-color)' },
//                     smooth: { type: 'continuous' }
//                 },
//                 physics: {
//                     enabled: true,
//                     solver: 'forceAtlas2Based',
//                     forceAtlas2Based: {
//                         gravitationalConstant: -50,
//                         centralGravity: 0.01,
//                         springLength: 100,
//                         springConstant: 0.08,
//                         avoidOverlap: 0.5
//                     }
//                 },
//                 interaction: { tooltipDelay: 200, hideEdgesOnDrag: true },
//                 groups: {
//                     0: { color: { background: 'var(--primary-color)', border: 'var(--primary-color-dark)' } },
//                     1: { color: { background: '#D6A24C', border: '#B5842B' } },
//                     2: { color: { background: '#4EC1B4', border: '#2D9A8C' } },
//                     3: { color: { background: '#C95A7C', border: '#A83A5A' } },
//                 }
//             };
//
//             // const network = new Network(networkContainer.current, data, options);
//             // network.on("stabilizationIterationsDone", () => {
//             //     network.stopSimulation();
//             // });
//             //
//             // return () => {
//             //     network.destroy();
//             // };
//         }
//     }, [params.simulationData]);
//
//     const handleParamChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//         const { name, value } = e.target;
//         setParams(prev => ({ ...prev, [name]: parseFloat(value) }));
//     };
//
//     return (
//         <div className="flex flex-col h-full bg-background-primary text-text-primary p-4 gap-4" dir="rtl">
//             <header className="text-center">
//                 <h1 className="text-2xl font-bold text-text-primary">تحلیلگر اتاق پژواک</h1>
//                 <p className="text-sm text-text-secondary mt-1">
//                     شبیه‌سازی کنید که چگونه ساختارهای شبکه اجتماعی باعث ایجاد جوامع ایزوله و قطبی می‌شوند.
//                 </p>
//             </header>
//
//             <div className="flex flex-col md:flex-row gap-4 flex-grow min-h-0">
//                 <aside className="md:w-1/4 lg:w-1/5 bg-background-secondary p-4 rounded-lg shadow-md flex flex-col gap-4 overflow-y-auto">
//                     <h2 className="text-lg font-semibold border-b border-border-color pb-2">پارامترها</h2>
//
//                     <div className="flex flex-col gap-2">
//                         <label htmlFor="nodeCount" className="text-sm font-medium">تعداد افراد</label>
//                         <input type="range" id="nodeCount" name="nodeCount" min="10" max="200" value={params.nodeCount} onChange={handleParamChange} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
//                         <span className="text-center text-xs text-text-secondary">{params.nodeCount} نفر</span>
//                     </div>
//
//                     <div className="flex flex-col gap-2">
//                         <label htmlFor="groups" className="text-sm font-medium">تعداد گروه‌ها</label>
//                         <input type="range" id="groups" name="groups" min="1" max="4" value={params.groups} onChange={handleParamChange} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
//                         <span className="text-center text-xs text-text-secondary">{params.groups} گروه</span>
//                     </div>
//
//                     <div className="flex flex-col gap-2">
//                         <label htmlFor="connectionProbability" className="text-sm font-medium">تراکم ارتباطات</label>
//                         <input type="range" id="connectionProbability" name="connectionProbability" min="0.05" max="0.5" step="0.01" value={params.connectionProbability} onChange={handleParamChange} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
//                         <span className="text-center text-xs text-text-secondary">{Math.round(params.connectionProbability * 100)}%</span>
//                     </div>
//
//                     <div className="flex flex-col gap-2">
//                         <label htmlFor="polarization" className="text-sm font-medium">میزان قطبی‌سازی</label>
//                         <input type="range" id="polarization" name="polarization" min="0.1" max="1.0" step="0.05" value={params.polarization} onChange={handleParamChange} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
//                         <span className="text-center text-xs text-text-secondary">{Math.round(params.polarization * 100)}% همفکری</span>
//                     </div>
//
//                     <button onClick={generateAndSetNetwork} className="w-full bg-primary-color text-white py-2 px-4 rounded-md text-sm font-semibold hover:bg-primary-color-dark transition-colors flex items-center justify-center gap-2">
//                         <ResetIcon />
//                         اجرای مجدد
//                     </button>
//
//                     <div className="border-t border-border-color pt-4 mt-auto">
//                         <h3 className="text-md font-semibold mb-2">ذخیره و بازیابی</h3>
//                         {isAuthenticated ? (
//                             <div className="flex flex-col gap-2">
//                                 <button onClick={handleSaveState} className="w-full bg-green-600 text-white py-2 px-4 rounded-md text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
//                                     <SaveIcon/>
//                                     ذخیره
//                                 </button>
//                                 <select onChange={(e) => setSelectedState(e.target.value)} value={selectedState} className="w-full bg-background-tertiary border border-border-color rounded-md p-2 text-sm">
//                                     <option value="">یک حالت را انتخاب کنید...</option>
//                                     {savedStates.map(s => <option key={s.id} value={s.id}>{`ذخیره شده در ${new Date(s.createdAt).toLocaleDateString('fa-IR')}`}</option>)}
//                                 </select>
//                                 <button onClick={handleLoadState} disabled={!selectedState} className="w-full bg-blue-600 text-white py-2 px-4 rounded-md text-sm hover:bg-blue-700 disabled:bg-gray-500 transition-colors flex items-center justify-center gap-2">
//                                     <LoadIcon />
//                                     بارگذاری
//                                 </button>
//                             </div>
//                         ) : (
//                             <p className="text-xs text-text-secondary text-center">برای ذخیره و بازیابی، لطفاً <a href="/login" className="text-primary-color hover:underline">وارد شوید</a>.</p>
//                         )}
//                     </div>
//                 </aside>
//
//                 <main className="md:w-3/4 lg:w-4/5 flex flex-col gap-4">
//                     <div ref={networkContainer} className="w-full flex-grow bg-background-secondary rounded-lg shadow-md relative min-h-[300px] md:min-h-0">
//                         {isLoading && <div className="absolute inset-0 bg-background-primary bg-opacity-50 flex items-center justify-center"><div className="loader"></div></div>}
//                     </div>
//                     <div className="w-full bg-background-secondary p-3 rounded-lg shadow-md flex items-center justify-around gap-4 text-center">
//                         <div className="flex flex-col">
//                             <span className="text-xs text-text-secondary">ماژولاریتی</span>
//                             <span className="text-lg font-bold text-primary-color">{metrics.modularity}</span>
//                             <p className="text-xs text-gray-500">(بالاتر = اتاق پژواک قوی‌تر)</p>
//                         </div>
//                         <div className="border-l border-border-color h-12"></div>
//                         <div className="flex flex-col">
//                             <span className="text-xs text-text-secondary">میانگین فاصله</span>
//                             <span className="text-lg font-bold text-yellow-500">{metrics.avgPathLength}</span>
//                             <p className="text-xs text-gray-500">(بالاتر = دسترسی سخت‌تر به نظرات مخالف)</p>
//                         </div>
//                     </div>
//                 </main>
//             </div>
//
//             {error && <div className="bg-red-900 border border-red-700 text-white px-4 py-2 rounded-md text-sm text-center">{error}</div>}
//         </div>
//     );
// }
//
// <style jsx>{`
//   .loader {
//     border: 4px solid var(--border-color);
//     border-top: 4px solid var(--primary-color);
//     border-radius: 50%;
//     width: 40px;
//     height: 40px;
//     animation: spin 1s linear infinite;
//   }
//   @keyframes spin {
//     0% { transform: rotate(0deg); }
//     100% { transform: rotate(360deg); }
//   }
// `}</style>
//

const Page = () => <></>
export default Page;