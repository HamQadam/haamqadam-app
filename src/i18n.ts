// import { notFound } from 'next/navigation';
// import { getRequestConfig } from 'next-intl/server';
//
// // Can be imported from a shared config
// const locales = ['fa', 'en'];
//
// export default getRequestConfig(async ({ locale }) => {
//     // This `if` statement is the crucial part that fixes the error.
//     // It validates that the incoming `locale` parameter is a valid locale.
//     if (!locales.includes(locale as any)) notFound();
//
//     return {
//         locale,
//         messages: (await import(`../messages/${locale}.json`)).default,
//     };
// });