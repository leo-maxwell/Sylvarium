---
title: "How to Completely Own a Keyboard"
subtitle: "Writing custom firmware for an HHKB layout keyboard"
---

## Background

My friend surprised me with a keyboard: the keyboard is a MatrixLAB Falcon clone made by the 迦蓝 (Kalam) team. Physically it is equipped with the classic HHKB layout; at the position of the traditional CapsLock key lies the Control key. I have always fancied the HHKB layout and I even secretly felt that at my level of expertise, I did not deserve an advanced layout like this. Because of the rather high price of the HHKB, although I always liked it, I never bought one. Hence this gift made me really happy, and I decided to just use it as if it were a genuine HHKB.

## Tinkering with Hardware

The keycaps were randomly installed when I got it. Also there were no HHKB sideprints, so how was I going to remember all of them? But I have no complaints about the build quality. Its enclosure is made of CNC aluminium with a high quality anodised finish, and it feels solid. That's why I don't have the slightest feeling that it is inferior just because it's an off-brand clone. It was equipped with switches in the Cherry red family, so it did not resemble the Topre switch feel of the official HHKB keyboard. Hence the first step was to deal with keycaps and switches. I bought keycaps and switches from Taobao and had them shipped to Australia by air. I also ordered some stronger springs for the spacebar. I chose the TTC Silent Bluish White V2 switch as GPT suggested it is the switch that resembles Topre the best.
With hot-swappable switch support and a switch remover the swap was a breeze. However, software problems manifested when I actually tried to use it.

## Tinkering with Software

This keyboard uses QMK firmware, and my friend had already given me the descriptive json file as well as the firmware bin. It is configurable using the official usevia.app via WebHID, which I thought was very convenient. But the problem with my Mac was: it could not correctly switch IME from ABC to others, such as Chinese or Japanese. Even if the IME was already in Chinese, it could not type Chinese characters.
At first I thought it might be a problem with macOS. After deeper investigation I found that the N-key rollover feature (NKRO) of QMK was the source of the problem. The problem disappeared immediately once NKRO was turned off. But the stock firmware does not support permanently disabling this feature, and I would have to press a key combo each time it gets replugged. How could anyone put up with that? I started to do my research for a solution.

## The Proactive Reverse Engineer: GPT

With the guidance of GPT I uploaded the json file and the firmware bin. Proactively it reverse engineered the firmware and figured out some behaviours. With preliminary results and reports, I started to use Claude Code to officially begin making my custom firmware.

## Entering bootloader

As I was not familiar with the hardware info, I disassembled the keyboard to check the markings on the chip to provide context for LLMs. The chip was a GigaDevice GD32F103C8T6 and I discovered empty pads just next to the chip marked with "RESET". I shorted them while plugged in and successfully entered DFU mode and gained access to the flash, from which I dumped the application firmware and confirmed it was consistent with the firmware bin we had. Only after that did I discover that by holding Esc while plugging in, we could also enter DFU mode, hence I reassembled the keyboard.

## Improvements

As we had learnt how to flash the firmware and how the stock firmware worked, I then tried to flash the custom firmware. Claude Code, living up to its name, wrote firmware that worked on the first try, apart from a missing Caps Lock LED. It was further revised 17 times, left the alpha stage at release 17, and at release 18 we declared the first official release. Major improvements are:

* Designed an architecture with a plain QMK base layer and a configuration layer on top of it, to allow for the maximum flexibility of configuration. The NKRO is disabled at the configuration layer.
* Adapted the built-in RGB lights to become status indicators, and removed the lighting effects control.
* Changed the four stock layers into six for the HHKB HHK/Mac/Win modes (base and Fn each), like the official HHKB.
* Added five virtual switches imitating the physical switches on the underside of HHKB keyboards, as mine does not have any physical switches. By pressing Fn+Control+Shift+1-5 the user could toggle each switch; one off-blink means it has been turned off and two off-blinks mean turned on. By using 0 in the combo the user could check the status of each switch via RGB lights.

## Epilogue

I gained a deeper understanding of free software advocates as it feels so wonderful to gain complete control over hardware and software. And I am considering seriously learning a CLI text editing tool, but the content creators I like each use a different one. Tsoding uses Emacs while Laurie Kirk uses VS Code, and Low Level uses Vim. The creator of Linux, Linus, uses a fork of MicroEmacs that he maintains himself. If any reader would like to recommend something to me, feel free to contact me.

![The keyboard lights](./keyboard-lights.png)
