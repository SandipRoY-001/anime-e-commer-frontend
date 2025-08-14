import.meta.env = {"BASE_URL": "/", "DEV": true, "MODE": "development", "PROD": false, "SSR": false, "VITE_CLERK_PUBLISHABLE_KEY": "pk_test_ZGV2b3RlZC1tYXJsaW4tOTkuY2xlcmsuYWNjb3VudHMuZGV2JA"};import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=58d9959c"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_reactDom_client from "/node_modules/.vite/deps/react-dom_client.js?v=58d9959c"; const createRoot = __vite__cjsImport1_reactDom_client["createRoot"];
import "/src/index.css?t=1755032623504";
import { BrowserRouter } from "/node_modules/.vite/deps/react-router.js?v=58d9959c";
import MyRoutes from "/src/Routes.tsx?t=1755032623504";
import { ClerkProvider } from "/node_modules/.vite/deps/@clerk_clerk-react.js?v=58d9959c";
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
if (!PUBLISHABLE_KEY) {
  throw new Error("Add your Clerk Publishable Key to the .env file");
}
createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxDEV(ClerkProvider, { publishableKey: PUBLISHABLE_KEY, children: /* @__PURE__ */ jsxDEV(BrowserRouter, { children: /* @__PURE__ */ jsxDEV(MyRoutes, {}, void 0, false, {
    fileName: "K:/animeE-comm/Frontend/src/main.tsx",
    lineNumber: 15,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "K:/animeE-comm/Frontend/src/main.tsx",
    lineNumber: 14,
    columnNumber: 5
  }, this) }, void 0, false, {
    fileName: "K:/animeE-comm/Frontend/src/main.tsx",
    lineNumber: 13,
    columnNumber: 3
  }, this)
);

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBY007QUFkTixTQUFTQSxrQkFBa0I7QUFDM0IsT0FBTztBQUNQLFNBQVNDLHFCQUFxQjtBQUM5QixPQUFPQyxjQUFjO0FBQ3JCLFNBQVNDLHFCQUFxQjtBQUU5QixNQUFNQyxrQkFBa0JDLFlBQVlDLElBQUlDO0FBRXhDLElBQUksQ0FBQ0gsaUJBQWlCO0FBQ3BCLFFBQU0sSUFBSUksTUFBTSxpREFBaUQ7QUFDbkU7QUFDQVIsV0FBV1MsU0FBU0MsZUFBZSxNQUFNLENBQUUsRUFBRUM7QUFBQUEsRUFDM0MsdUJBQUMsaUJBQWMsZ0JBQWdCUCxpQkFDN0IsaUNBQUMsaUJBQ0MsaUNBQUMsY0FBRDtBQUFBO0FBQUE7QUFBQTtBQUFBLFNBQVMsS0FEWDtBQUFBO0FBQUE7QUFBQTtBQUFBLFNBRUEsS0FIRjtBQUFBO0FBQUE7QUFBQTtBQUFBLFNBSUE7QUFDRiIsIm5hbWVzIjpbImNyZWF0ZVJvb3QiLCJCcm93c2VyUm91dGVyIiwiTXlSb3V0ZXMiLCJDbGVya1Byb3ZpZGVyIiwiUFVCTElTSEFCTEVfS0VZIiwiaW1wb3J0IiwiZW52IiwiVklURV9DTEVSS19QVUJMSVNIQUJMRV9LRVkiLCJFcnJvciIsImRvY3VtZW50IiwiZ2V0RWxlbWVudEJ5SWQiLCJyZW5kZXIiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsibWFpbi50c3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgY3JlYXRlUm9vdCB9IGZyb20gXCJyZWFjdC1kb20vY2xpZW50XCI7XG5pbXBvcnQgXCIuL2luZGV4LmNzc1wiO1xuaW1wb3J0IHsgQnJvd3NlclJvdXRlciB9IGZyb20gXCJyZWFjdC1yb3V0ZXJcIjtcbmltcG9ydCBNeVJvdXRlcyBmcm9tIFwiLi9Sb3V0ZXNcIjtcbmltcG9ydCB7IENsZXJrUHJvdmlkZXIgfSBmcm9tIFwiQGNsZXJrL2NsZXJrLXJlYWN0XCI7XG5cbmNvbnN0IFBVQkxJU0hBQkxFX0tFWSA9IGltcG9ydC5tZXRhLmVudi5WSVRFX0NMRVJLX1BVQkxJU0hBQkxFX0tFWTtcblxuaWYgKCFQVUJMSVNIQUJMRV9LRVkpIHtcbiAgdGhyb3cgbmV3IEVycm9yKFwiQWRkIHlvdXIgQ2xlcmsgUHVibGlzaGFibGUgS2V5IHRvIHRoZSAuZW52IGZpbGVcIik7XG59XG5jcmVhdGVSb290KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicm9vdFwiKSEpLnJlbmRlcihcbiAgPENsZXJrUHJvdmlkZXIgcHVibGlzaGFibGVLZXk9e1BVQkxJU0hBQkxFX0tFWX0+XG4gICAgPEJyb3dzZXJSb3V0ZXI+XG4gICAgICA8TXlSb3V0ZXMgLz5cbiAgICA8L0Jyb3dzZXJSb3V0ZXI+XG4gIDwvQ2xlcmtQcm92aWRlcj5cbik7XG4iXSwiZmlsZSI6Iks6L2FuaW1lRS1jb21tL0Zyb250ZW5kL3NyYy9tYWluLnRzeCJ9