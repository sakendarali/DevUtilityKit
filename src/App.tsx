import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from '@/context/ThemeContext'
import { FavoritesProvider } from '@/context/FavoritesContext'
import { HistoryProvider } from '@/context/HistoryContext'
import { ToastProvider } from '@/context/ToastContext'
import { AppLayout } from '@/components/layout/AppLayout'
import { TOOLS } from '@/data/tools'

// Pages
import { DashboardPage } from '@/pages/DashboardPage'
import { AllToolsPage } from '@/pages/AllToolsPage'
import { FavoritesPage } from '@/pages/FavoritesPage'
import { RecentPage } from '@/pages/RecentPage'
import { CategoryPage } from '@/pages/CategoryPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { AboutPage } from '@/pages/AboutPage'
import { ToolWrapperPage } from '@/pages/ToolWrapperPage'

// Beginner Tools
import { JsonFormatterTool } from '@/tools/json-formatter/JsonFormatterTool'
import { Base64Tool } from '@/tools/base64/Base64Tool'
import { UuidTool } from '@/tools/uuid/UuidTool'
import { TimestampTool } from '@/tools/timestamp/TimestampTool'
import { UrlEncoderTool } from '@/tools/url-encoder/UrlEncoderTool'
import { TextUtilsTool } from '@/tools/text-utils/TextUtilsTool'
import { CaseConverterTool } from '@/tools/case-converter/CaseConverterTool'

// Intermediate Tools
import { JwtDecoderTool } from '@/tools/jwt-decoder/JwtDecoderTool'
import { HashGeneratorTool } from '@/tools/hash-generator/HashGeneratorTool'
import { RegexTesterTool } from '@/tools/regex-tester/RegexTesterTool'
import { JsonCsvTool } from '@/tools/json-csv/JsonCsvTool'
import { UrlParserTool } from '@/tools/url-parser/UrlParserTool'
import { HtmlEncoderTool } from '@/tools/html-encoder/HtmlEncoderTool'
import { CssFormatterTool } from '@/tools/css-formatter/CssFormatterTool'

// Advanced Tools
import { ApiTesterTool } from '@/tools/api-tester/ApiTesterTool'
import { JsonDiffTool } from '@/tools/json-diff/JsonDiffTool'
import { HttpHeadersTool } from '@/tools/http-headers/HttpHeadersTool'
import { WebSocketTesterTool } from '@/tools/websocket-tester/WebSocketTesterTool'
import { CronParserTool } from '@/tools/cron-parser/CronParserTool'
import { SqlFormatterTool } from '@/tools/sql-formatter/SqlFormatterTool'
import { MarkdownPreviewTool } from '@/tools/markdown-preview/MarkdownPreviewTool'

export default function App() {
  const getTool = (id: string) => TOOLS.find((t) => t.id === id)!

  return (
    <ThemeProvider>
      <FavoritesProvider>
        <HistoryProvider>
          <ToastProvider>
            <BrowserRouter basename={import.meta.env.BASE_URL}>
              <Routes>
                <Route path="/" element={<AppLayout />}>
                  {/* Main Pages */}
                  <Route index element={<DashboardPage />} />
                  <Route path="tools" element={<AllToolsPage />} />
                  <Route path="favorites" element={<FavoritesPage />} />
                  <Route path="recent" element={<RecentPage />} />
                  <Route path="category/:categoryId" element={<CategoryPage />} />
                  <Route path="settings" element={<SettingsPage />} />
                  <Route path="about" element={<AboutPage />} />

                  {/* Beginner Tools */}
                  <Route
                    path="tools/json-formatter"
                    element={
                      <ToolWrapperPage tool={getTool('json-formatter')}>
                        <JsonFormatterTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/base64"
                    element={
                      <ToolWrapperPage tool={getTool('base64')}>
                        <Base64Tool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/uuid"
                    element={
                      <ToolWrapperPage tool={getTool('uuid')}>
                        <UuidTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/timestamp"
                    element={
                      <ToolWrapperPage tool={getTool('timestamp')}>
                        <TimestampTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/url-encoder"
                    element={
                      <ToolWrapperPage tool={getTool('url-encoder')}>
                        <UrlEncoderTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/text-utils"
                    element={
                      <ToolWrapperPage tool={getTool('text-utils')}>
                        <TextUtilsTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/case-converter"
                    element={
                      <ToolWrapperPage tool={getTool('case-converter')}>
                        <CaseConverterTool />
                      </ToolWrapperPage>
                    }
                  />

                  {/* Intermediate Tools */}
                  <Route
                    path="tools/jwt-decoder"
                    element={
                      <ToolWrapperPage
                        tool={getTool('jwt-decoder')}
                        securityNotice="Decoding is not signature verification. This tool parses token headers and payload claims client-side. Never trust unverified claims without server cryptographic validation."
                      >
                        <JwtDecoderTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/hash-generator"
                    element={
                      <ToolWrapperPage
                        tool={getTool('hash-generator')}
                        securityNotice="All cryptographic hashes are calculated using modern hardware-accelerated Web Crypto API (crypto.subtle). No plain text or file data leaves your browser."
                      >
                        <HashGeneratorTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/regex-tester"
                    element={
                      <ToolWrapperPage tool={getTool('regex-tester')}>
                        <RegexTesterTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/json-csv"
                    element={
                      <ToolWrapperPage tool={getTool('json-csv')}>
                        <JsonCsvTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/url-parser"
                    element={
                      <ToolWrapperPage tool={getTool('url-parser')}>
                        <UrlParserTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/html-encoder"
                    element={
                      <ToolWrapperPage tool={getTool('html-encoder')}>
                        <HtmlEncoderTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/css-formatter"
                    element={
                      <ToolWrapperPage tool={getTool('css-formatter')}>
                        <CssFormatterTool />
                      </ToolWrapperPage>
                    }
                  />

                  {/* Advanced Tools */}
                  <Route
                    path="tools/api-tester"
                    element={
                      <ToolWrapperPage
                        tool={getTool('api-tester')}
                        securityNotice="Browser CORS restrictions apply. Endpoints must send 'Access-Control-Allow-Origin: *' (or include your origin) to allow browser fetch requests. No authentication headers or request bodies are uploaded to telemetry."
                      >
                        <ApiTesterTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/json-diff"
                    element={
                      <ToolWrapperPage tool={getTool('json-diff')}>
                        <JsonDiffTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/http-headers"
                    element={
                      <ToolWrapperPage tool={getTool('http-headers')}>
                        <HttpHeadersTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/websocket-tester"
                    element={
                      <ToolWrapperPage tool={getTool('websocket-tester')}>
                        <WebSocketTesterTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/cron-parser"
                    element={
                      <ToolWrapperPage tool={getTool('cron-parser')}>
                        <CronParserTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/sql-formatter"
                    element={
                      <ToolWrapperPage
                        tool={getTool('sql-formatter')}
                        securityNotice="Formatting and beautification only. DevUtilityKit will never connect to external databases or execute arbitrary SQL statements."
                      >
                        <SqlFormatterTool />
                      </ToolWrapperPage>
                    }
                  />
                  <Route
                    path="tools/markdown-preview"
                    element={
                      <ToolWrapperPage tool={getTool('markdown-preview')}>
                        <MarkdownPreviewTool />
                      </ToolWrapperPage>
                    }
                  />

                  {/* Catch-all redirect to Dashboard */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </ToastProvider>
        </HistoryProvider>
      </FavoritesProvider>
    </ThemeProvider>
  )
}
