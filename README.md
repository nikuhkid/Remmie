# Remmie

[Open the browser access page](https://nikuhkid.github.io/Remmie/)

Remmie is a personal remote-access project focused on responsiveness, image quality and adaptability to varying network conditions. It explores the trade-offs behind lag, reduced smoothness and quality loss when existing remote-desktop workflows do not provide the desired experience.

This repository contains the browser access page. A compatible Remmie host must already be running on the computer you want to access. Host installation and distribution are handled separately.

## Project direction

The long-term goal is to let the host select individual applications that a viewer can access, such as a local LLM application, with capture and input limited to those selected applications.

Application-only access is planned work. The current implementation shares a full desktop/display and provides input according to the host's permissions. It does not isolate a session to a particular application.

Full-desktop access is the working implementation at this stage because desktop streaming follows an established, well-documented path that the project has already exercised through functional testing. Application selection and isolation will require their own implementation and validation.

## Current viewer

- Desktop video and optional host audio over WebRTC.
- General, Office, Media and Gaming profiles, with codec, resolution and frame-rate controls where supported by the host and browser.
- Keyboard and mouse input subject to the host's permissions, including fullscreen and immersive controls.
- Phone layout and touch controls, including zoom, panning and remote typing on supported devices.
- Text clipboard synchronisation when enabled by the host and permitted by the browser.
- File upload and download in General and Office when allowed by the host.
- Connection and stream measurements for investigating delivery rate, delay, frame delivery and audio stability.

Feature availability depends on the host version, host settings and browser capabilities. The current implementation has project-level functional tests; performance varies with the actual devices, content and connection.

## Connect

1. Start sharing in the host application on the computer you want to access.
2. Open the browser access page and enter the host's address in Server.
3. Enter the password configured locally on that host and select Connect.
4. Choose a suitable profile and adjust the available stream settings for the session.

The host must be reachable from the viewing device, and its HTTPS certificate must be trusted by that device. For a private address using the host's own certificate, use the host's certificate-export instructions and verify the certificate before trusting it.

## Connection and performance

Session setup contacts the entered host over HTTPS. Video, audio and interactive session data use WebRTC.

Connection availability depends on host reachability, HTTPS setup, browser compatibility and the available network path. Stream quality and responsiveness depend on bandwidth, latency, jitter, packet loss and the capture, encoding and decoding capacity of both devices.

The aim is to adapt quality and responsiveness to those conditions rather than assume that one codec or preset is the best fit for every session. Measurements and profile controls help evaluate that balance; they do not guarantee a particular result on every connection.

## Scope

This repository publishes the access page through GitHub Pages. It does not provide the host installer. Host-selected application access remains a future goal; current sessions use full-desktop access.
