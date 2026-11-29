# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability in DevUtilityKit, please report it via private security advisory on GitHub or email security@devutilitykit.io.

## Local Processing Guarantee

DevUtilityKit is engineered to run client-side in the browser:
- Sensitive inputs, cryptographic keys, and tokens are kept in transient application state.
- No network requests are dispatched without explicit user action.
- The REST API Tester alerts users to cross-origin limitations before sending calls.
