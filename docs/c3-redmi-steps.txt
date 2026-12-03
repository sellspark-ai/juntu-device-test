# C3 Redmi steps (JO3): one test session (Redmi Note 13 Pro, pt-BR; also Chrome on the Redmi)

## English

### What this file is

This is one Redmi test session for everything built since the last Redmi test (JB2, built from `3d9a92b`). Daniel asked for all Juntu work to be done first and tested on the Redmi once, at the end (D407.16, again D426.26: "do the merge etc first, and then we will do the user testing afterwards on the full finished version"). C3 holds everything C2 held (C2 was never tested on the Redmi) plus JO3's rows: the teleprompter (J-IG-18 to J-IG-20) and voice split (J-VO-12). It holds, in this order: GS1 R0 on the old APK, the install of the new APK, FL9's checks 1 to 51, the rows built before JO1 that were never on the Redmi, the JO1 rows, the review fixes, J-IG-17, the JO3 rows (J3-1 to J3-11), and GS1's checks R1 to R9. C2's checks are kept as they were; only the quote line numbers moved (two new keys). At the end are two decided notes and the list of known lows.

- **Phone:** Redmi Note 13 Pro (MIUI / HyperOS), system language Brazilian Portuguese.
- **App:** Juntu debug test APK `jo1-build-1`, applicationId `app.juntu.app`, built from C3 = commit `e90a8cb` on branch `jo1-build-1` (C2 = `2d9a702` with the work of JO3 and JO4 and JO5's fix merged). The build stamp in the app begins with `0.1.0 e90a8cb`.
- **APK file:** `apk/juntu-debug.apk` in the repository `sellspark-ai/juntu-device-test`, 9881287 bytes (about 9.9 MB). Its sha256 (also in `apk/SHA256SUMS.txt`):

```
a91329880e4c6115bfbb983187d5f5658856c08a14d1bbc856953abb1e229d6c  juntu-debug.apk
```

- **Web build (Chrome on the Redmi, and the iPad):** https://sellspark-ai.github.io/juntu-device-test/app/, built from the same commit `e90a8cb`; its `index.html` sha256 is `98c0eda4d133070c8b6375ab6f9bb669629677ed9f546127026ae480f1dad157` (also in that folder's `SHA256SUMS.txt`).
- Nothing is on `sellspark-ai/juntu-device-test` until coordinator 113's go and Daniel's publish line. Start only when both files are there.

### How to read this

- Each step is one action, followed by what you should see. Juntu's own words are quoted in Portuguese exactly as `app/src/brand/pt-BR.json` holds them at `e90a8cb`, followed by their key and line, as (key pt-BR.json:LINE). A script checked every one against the file.
- Words in braces, such as `{percent}`, `{size}` or `{n}`, are filled in by the app (a number, a size, a name). A plural text is quoted with only the branch that fits, where `#` is the number.
- Words that are not Juntu's (Android, MIUI / HyperOS, Chrome, Google's own screens, Incompetech's track names, the effect names in the effects list) are not in pt-BR.json. They are named without a key. Android or MIUI menu wording that could not be confirmed is marked "(wording not confirmed)".
- "APK" means the installed Juntu app. "Chrome" means Juntu's web build opened in Chrome on the Redmi.
- Every check ends with "Result: not confirmed". Replace it with "passed" or with what you saw instead (a screenshot helps).

### Order

1. **GS1 R0 first, on the old APK.** R0 records what the old APK does, so it must be done before the new APK is installed. You should see R0's result written down before you start Install.
2. **Install** the new APK. You should see Juntu open with its old data (Install steps 7 and 8).
3. **FL9 checks 1 to 51**, in order. You should see each check end with its Result line filled in.
4. **Rows built before JO1** (FL1), then **the JO1 rows**, then **the review fixes** and **J-IG-17**. You should see each one end with its Result line filled in.
5. **The JO3 rows** J3-1 to J3-11 (the teleprompter and voice split), in order. You should see each one end with its Result line filled in.
6. **GS1 checks R1 to R9**, in GS1's order. R2 begins with "install the new APK": that is already done in step 2, so do not install again. You should see each R check end with its Result line filled in.

Before any check that connects Google Drive or YouTube, Daniel's five Google Cloud console steps in `docs/plans/2026-11-19-gs1/plan.md` section 4 must be done (all in the Drive project). Without the Android client step, every connect ends in "O login do Google não terminou. Tente de novo." (youtube.connect_failed pt-BR.json:623). If Google sign-in fails in an FL9 check, do GS1 R1 (Google Play services) and report it.

### GS1 R0. Old APK, before installing the new one

1. With the old Juntu APK still installed, open Juntu. You should see Juntu open as before.
2. Tap "Conectar ao YouTube" (youtube.connect pt-BR.json:622). You should see Juntu start the Google sign-in, then a Google error page or no window at all (Google's own page, not Juntu's text).
3. Wait a few seconds. You should see "O login do Google não terminou. Tente de novo." (youtube.connect_failed pt-BR.json:623).
4. Write down what appeared. This records, on the phone, the WebView block that Google documents. You should see Juntu still open, with "Conectar ao YouTube" (youtube.connect pt-BR.json:622) still offered (not confirmed).

Result: not confirmed

### Install

1. On the Redmi, open Chrome and go to https://sellspark-ai.github.io/juntu-device-test/apk/juntu-debug.apk (the file lives in the repository `sellspark-ai/juntu-device-test`, folder `apk`; it is 9881287 bytes). You should see Chrome start downloading `juntu-debug.apk`, or ask whether to keep the file (not confirmed).
2. If Chrome asks whether to keep the file, keep it (Chrome's wording). You should see the download finish, with `juntu-debug.apk` in Chrome's Downloads list (not confirmed). The file lands in Arquivos > Downloads (the MIUI app may be called Gerenciador de arquivos; wording not confirmed).
3. Optional: check the sha256. On a computer, download the same file from https://sellspark-ai.github.io/juntu-device-test/apk/juntu-debug.apk and run `sha256sum juntu-debug.apk`. You should see `a91329880e4c6115bfbb983187d5f5658856c08a14d1bbc856953abb1e229d6c  juntu-debug.apk`, the same as the line for `juntu-debug.apk` in `apk/SHA256SUMS.txt`. If it does not match, stop and do not install.
4. Allow installs from Chrome the first time (steps 4.1 to 4.5 below). You should see, at the end of step 4.5, Android's install screen for Juntu (not confirmed).
   1. Tap the downloaded file (Chrome's Downloads list, or Arquivos > Downloads). You should see either Android's install screen for Juntu or a message that installs from this source are blocked (not confirmed).
   2. If the phone blocks it, tap Configurações in the message (wording not confirmed). You should see the install-permission setting for Chrome, with the switch Permitir desta fonte (wording not confirmed).
   3. Turn on Permitir desta fonte (wording not confirmed). You should see the switch on (not confirmed).
   4. Optional: open Configurações > Apps > Permissões > Instalar apps desconhecidos > Chrome (wording not confirmed; older MIUI names it Fontes desconhecidas, wording not confirmed). You should see the same switch on there too (not confirmed).
   5. Go back to the install screen. You should see Android's install screen for Juntu (not confirmed).
5. Install over the old APK (steps 5.1 to 5.3 below). Do **not** uninstall the old Juntu first: uninstalling erases Juntu's takes and Projects on the phone. The new APK is signed with the same debug key and has the same applicationId, so it installs over the old one. You should see, at the end, Android say the app was installed (not confirmed).
   1. Android asks whether to update the existing app; tap Atualizar or Instalar (Android's wording, not confirmed). You should see Android install the app, with a progress indicator (not confirmed).
   2. If MIUI's security scan or Google Play Protect warns about an unknown app, choose to install anyway (Instalar mesmo assim or similar; wording not confirmed). You should see the install go on (not confirmed).
   3. If Android says the app was not installed because it conflicts with an existing app, stop and report it: do not uninstall. You should see the old Juntu still on the phone, unchanged (not confirmed).
6. Tap Abrir (Android's wording, not confirmed), or open Juntu from the home screen. You should see Juntu start (not confirmed: on the editor or on the last Project).
7. Look at the first screen. You should see Juntu in Portuguese, with the editor and its Projects as before, and Android asking for no new permission at install (the one new permission, VIBRATE for J-LM-7, is a normal permission with no prompt).
8. Check that Juntu's data stayed: tap "Mais" (app.more pt-BR.json:22), then "Projetos" (projects.title pt-BR.json:785). Installing over the old APK keeps Juntu's data (takes, Projects, the Library) because the old and the new APK are signed with the same debug key (certificate SHA-256 `DA:9F:DA:26:73:30:F6:CE:18:A8:B0:FD:16:97:F5:41:8A:A9:BC:C2:AB:A1:AF:4F:BB:CC:D5:33:1F:BC:83:24`, per `app/android/app/README-keystore.md`) and have the same applicationId. You should see the old Projects still listed, and, back in the editor under "Adicionar" (app.add pt-BR.json:11), the old videos, photos and music still on the "Biblioteca" (app.library pt-BR.json:45) tab.

Result: not confirmed

### FL9 checks 1 to 51 (APK unless the check says Chrome)

These are JB2's FL9 checks (`docs/handoff/jb2-redmi-steps.md`), kept as they were, with every quote checked again at `e90a8cb` and steps that held two actions split in two. Since JB2, "Adicionar" (app.add pt-BR.json:11) opens the Gallery on its "Neste celular" (gallery.phone pt-BR.json:243) tab; "Gravar" (capture.open pt-BR.json:633) and "Escolher arquivos" (app.choose_files pt-BR.json:13) are still at its top, and the Library is its "Biblioteca" (app.library pt-BR.json:45) tab.

#### 1. Camera (part 27 H1)

1. Open Juntu (the new APK is already installed, Install). You should see the editor (not confirmed: it may open on the last Project).
2. Tap "Adicionar" (app.add pt-BR.json:11). You should see the Gallery, with "Gravar" (capture.open pt-BR.json:633) at its top.
3. Tap "Gravar" (capture.open pt-BR.json:633). You should see Android ask for the camera and the microphone (Android's text), the first time only.
4. Allow both. You should see the live picture.
5. Hold the phone upright. You should see the chips "Moldura 9:16" (capture.frame pt-BR.json:661), "Grade" (capture.grid pt-BR.json:660), "Temporizador: {value}" (capture.timer pt-BR.json:654), "Teleprompter" (capture.prompter pt-BR.json:720) and "Duração: {value}" (capture.limit pt-BR.json:655), and the switch "Vídeo" (capture.mode.video pt-BR.json:643) / "Foto" (capture.mode.photo pt-BR.json:644), above or below the picture, never over it.
6. Turn the phone sideways. You should see the shutter in a rail at the right edge.
7. Record a short clip with "Gravar" (capture.record pt-BR.json:645) and stop it. You should see a take card for it.
8. Switch to "Foto" (capture.mode.photo pt-BR.json:644) and tap "Tirar foto" (capture.take_photo pt-BR.json:647). You should see a take card for the photo.
9. Open Configurações > Apps > Juntu > Permissões (wording not confirmed). You should see Câmera and Microfone listed as allowed (Android's words).
10. Turn Câmera off, go back to Juntu and open "Gravar" (capture.open pt-BR.json:633) again. You should see "Permita a câmera para o Juntu nas Configurações do aparelho e tente de novo." (capture.cam_denied_android pt-BR.json:700) above "Tentar de novo" (capture.retry pt-BR.json:707).
11. Turn Câmera back on and tap "Tentar de novo" (capture.retry pt-BR.json:707). You should see the live picture come back.

Result: not confirmed

#### 2. The Subtitle panel's preview

1. Upright, tap a subtitle on the timeline. You should see it selected and "Legenda" (editor.tool.subtitle pt-BR.json:145) in the tool row (not confirmed).
2. Tap "Legenda" (editor.tool.subtitle pt-BR.json:145). You should see the video take at least about 40 % of the height, the record row hidden, and a round Play button at the video's bottom-left that TalkBack reads as "Reproduzir" (app.play pt-BR.json:54).
3. Tap that Play button. You should see the Short play with the panel open, and TalkBack now read the button as "Pausar" (app.pause pt-BR.json:52).
4. Tap it again. You should see the Short pause.
5. Open in turn "Transição" (editor.transition.title pt-BR.json:159), "Reenquadrar" (editor.tool.reframe pt-BR.json:141), "Filtro de pele" (editor.tool.skin pt-BR.json:793) and "Velocidade" (editor.tool.speed pt-BR.json:142). You should see the same preview and Play button in each.
6. Open "Transição" (editor.transition.title pt-BR.json:159) again and keep it open. You should see "Aplicar a todas as transições" (editor.transition.apply_all pt-BR.json:152) whole, without scrolling.

Result: not confirmed

#### 3. The Credit panel at 360 px

1. Tap a music item from "Biblioteca de músicas" (music.from_library pt-BR.json:421). You should see it selected, with "Crédito" (credit.tool pt-BR.json:90) in the tool row (not confirmed).
2. Tap "Crédito" (credit.tool pt-BR.json:90). You should see the credit text in its own scrolling box and "Copiar crédito" (credit.copy pt-BR.json:81) always in view.
3. Add a second song without a credit (an MP3 of your own, with "MP3 dos Arquivos" (music.from_files pt-BR.json:419)). You should see a second music track on the timeline.
4. Tap the first song. You should see the first music track selected.
5. Tap "Crédito" (credit.tool pt-BR.json:90) again. You should see "{track} está sem o crédito completo, então não pode ir para o YouTube. Selecione a {select} na linha do tempo para removê-la." (credit.missing_other pt-BR.json:86), with {track} and {select} filled with the track's name, built from "Faixa {n}" (app.track_n pt-BR.json:76) (for example Faixa 2).
6. Open "Crédito" (credit.tool pt-BR.json:90) on a retagged Kevin MacLeod MP3. You should see "A {track} é "{title}" de Kevin MacLeod? Se for, o Juntu coloca o crédito no YouTube." (credit.unsure pt-BR.json:92) with "Sim, adicionar crédito" (credit.confirm pt-BR.json:78) on one line.

Result: not confirmed

#### 4. The Upload sheet's terms notice (APK or Chrome)

1. Export. You should see "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170) when it ends.
2. Tap "Enviar para o YouTube" (upload.action pt-BR.json:547) and do not connect yet. You should see, just above the main button, "Ao tocar em "{button}", você certifica que o conteúdo enviado está em conformidade com os Termos de Serviço do YouTube (incluindo as Diretrizes da Comunidade do YouTube) em {url}. Não viole os direitos autorais nem os direitos de privacidade de terceiros." (upload.notice pt-BR.json:580), with {button} filled with "Conectar ao YouTube" (youtube.connect pt-BR.json:622), the link "Termos de Serviço do YouTube" (youtube.terms pt-BR.json:629), and "Copiar crédito" (credit.copy pt-BR.json:81) and "Cancelar" (app.cancel pt-BR.json:12) always visible.
3. Turn airplane mode on. You should see "Sem internet. Conecte-se para enviar." (upload.offline pt-BR.json:548) and the send button turned off.
4. Turn airplane mode off. You should see the send button come back.

Result: not confirmed

#### 5. The script button

1. Look under the mic in the record row. You should see "Roteiro" (voice.short.prompter pt-BR.json:612) whole.
2. Tap it. You should see "Teleprompter" (capture.prompter.title pt-BR.json:721) open, with its field "Roteiro" (capture.prompter.script pt-BR.json:722).

Result: not confirmed

#### 6. The credit lead (part 21)

1. Put a track from "Biblioteca de músicas" (music.from_library pt-BR.json:421) in a Short. You should see ""{title}" adicionada. O crédito foi salvo junto." (music.added pt-BR.json:390) and the track on the timeline.
2. Tap "Exportar" (export.action pt-BR.json:168). You should see "Salvar em" (export.dest.title pt-BR.json:175) open, with "Ao salvar neste aparelho, o vídeo não leva descrição. Cole este crédito onde publicar." (credit.lead.export pt-BR.json:82) above the credit.
3. Export, and wait for "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170). You should see the same "Ao salvar neste aparelho, o vídeo não leva descrição. Cole este crédito onde publicar." (credit.lead.export pt-BR.json:82) above the credit there too, and the video upright at about half the screen's width, with its save button in view.

Result: not confirmed

#### 7. Delete after Split (part 22 M1)

1. In a Short with two clips, tap the first clip. You should see, in its tool row with no swipe, "Dividir" (editor.tool.split pt-BR.json:143), right after it "Excluir" (app.delete pt-BR.json:25), then "Aparar" (editor.tool.trim pt-BR.json:146).
2. Swipe to the end of the tool row (or tap "Mais ferramentas" (editor.tools.more_right pt-BR.json:150)). You should see the last two are "Mover para a esquerda" (app.move_left pt-BR.json:47) and "Mover para a direita" (app.move_right pt-BR.json:48).

Result: not confirmed

#### 8. Named music cards (part 22 M2)

1. Save "8bit Dungeon Boss" (a song title, not Juntu's text) from "Biblioteca de músicas" (music.from_library pt-BR.json:421). You should see the song in "Biblioteca" (app.library pt-BR.json:45) as a music card (not confirmed).
2. In "Biblioteca" (app.library pt-BR.json:45), tap that card's remove button. You should see "Remover da Biblioteca?" (gallery.remove_title pt-BR.json:251) and the card named by "{title}, {duration}" (gallery.card_music_named pt-BR.json:222), read as 8bit Dungeon Boss, 0:20,0.
3. Tap "Cancelar" (app.cancel pt-BR.json:12) and look at your own MP3's card. You should see it still read "Música, {duration}" (gallery.card_music pt-BR.json:221) with its length.
4. Turn TalkBack on and touch the 8bit Dungeon Boss card's remove button. You should hear TalkBack read "Remover da Biblioteca: {item}" (gallery.remove_item pt-BR.json:249), with {item} as 8bit Dungeon Boss, 0:20,0.

Result: not confirmed

#### 9. The unsaved ask (parts 22 H1, 24 M3)

1. Tap "Exportar" (export.action pt-BR.json:168). You should see "Salvar em" (export.dest.title pt-BR.json:175) with "Este aparelho" (export.dest.device pt-BR.json:176) and "Google Drive" (export.dest.drive pt-BR.json:177).
2. With "Este aparelho" (export.dest.device pt-BR.json:176) on and "Google Drive" (export.dest.drive pt-BR.json:177) off, export. You should see "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170) when it ends.
3. Tap "Fechar" (app.close pt-BR.json:20). You should see "O vídeo exportado ainda não foi salvo." (export.unsaved.title pt-BR.json:198), "Se fechar agora, você precisa exportar de novo. Seu projeto continua salvo." (export.unsaved.body pt-BR.json:199), "Voltar" (export.unsaved.keep pt-BR.json:200) and "Descartar" (export.unsaved.discard pt-BR.json:201) (in red).
4. Tap "Voltar" (export.unsaved.keep pt-BR.json:200). You should see Export done again.
5. Tap "Salvar no celular" (export.save_to_phone pt-BR.json:174). You should see "Salvo na sua galeria (Movies/Juntu)." (app.saved_gallery pt-BR.json:60).
6. Tap "Fechar" (app.close pt-BR.json:20). You should see it close with no ask.
7. Repeat steps 1 to 3, then tap "Descartar" (export.unsaved.discard pt-BR.json:201). You should see the editor, with the top bar still saying "Salvo" (editor.saved pt-BR.json:135).
8. Nothing to do here: with "Google Drive" (export.dest.drive pt-BR.json:177) also on, see check 31; with only "Google Drive" (export.dest.drive pt-BR.json:177) on, see checks 23 and 32. You should see, in those checks, the Close question that fits each case.

Result: not confirmed

#### 10. Permission lines (part 23)

1. Take the microphone away from Juntu in Configurações > Apps > Juntu > Permissões (wording not confirmed). You should see the microphone shown as not allowed there (not confirmed).
2. In the editor, tap the red "Gravar" (voice.record pt-BR.json:602). You should see no recording start, "Permita o microfone para o Juntu nas Configurações do aparelho e tente de novo." (voice.permission.denied_android pt-BR.json:599), and nowhere the words Safari, Ajustes or iPad.
3. Give the microphone back. You should see the microphone shown as allowed again in Configurações > Apps > Juntu > Permissões (wording not confirmed).

Result: not confirmed

#### 11. Take card (parts 24 H1, 24b, 30, 37, 37b, 37c)

1. Google Drive off. Tap "Adicionar" (app.add pt-BR.json:11). You should see the Gallery with "Gravar" (capture.open pt-BR.json:633) at its top.
2. Tap "Gravar" (capture.open pt-BR.json:633). You should see the camera open with its live picture and the pill "Gravações ficam no Juntu" (capture.dest.device pt-BR.json:637).
3. Tap the pill. You should see "Onde ficam as gravações" (capture.dest.title pt-BR.json:639) with "Google Drive" (capture.dest.drive_switch pt-BR.json:640) and "No Juntu" (capture.dest.device_switch pt-BR.json:641).
4. Tap "Pronto" (capture.done pt-BR.json:642). You should see the sheet close.
5. Tap "Gravar" (capture.record pt-BR.json:645) and record a few seconds. You should see the time count.
6. Tap "Parar" (capture.stop pt-BR.json:646). You should see "Terminando a gravação" (capture.saving pt-BR.json:652) for a moment, then the card "No Juntu, {size}" (capture.take.held pt-BR.json:672) next to "Salvar no celular" (export.save_to_phone pt-BR.json:174) (not "Baixar" (capture.download pt-BR.json:714)).
7. Tap "Salvar no celular" (export.save_to_phone pt-BR.json:174) once. You should see "Preparando" (capture.preparing pt-BR.json:715), then "Salvou? Remover a cópia do Juntu" (capture.saved_ask pt-BR.json:718) with "Remover" (capture.remove pt-BR.json:679) and "Manter" (capture.keep pt-BR.json:682).
8. Tap "Manter" (capture.keep pt-BR.json:682). You should see "Salvo neste aparelho" (capture.saved pt-BR.json:719), and the take in Galeria (MIUI's gallery app), album Juntu (Movies/Juntu).
9. Switch to "Foto" (capture.mode.photo pt-BR.json:644) and tap "Tirar foto" (capture.take_photo pt-BR.json:647). You should see its card with "Adicionar ao Projeto" (capture.add_project pt-BR.json:710) and "Salvar no celular" (export.save_to_phone pt-BR.json:174); saved, it goes to Pictures/Juntu.
10. Switch back to "Vídeo" (capture.mode.video pt-BR.json:643) and set "Duração: {value}" (capture.limit pt-BR.json:655) from "Sem limite" (capture.no_limit pt-BR.json:657) to "{n} s" (capture.seconds pt-BR.json:658) with {n} = 15. You should see the chip read Duração: 15 s.
11. Tap "Gravar" (capture.record pt-BR.json:645) and wait 15 s. You should see "Parou no limite de duração. A gravação ficou no Juntu." (capture.stopped_limit pt-BR.json:683), with nothing cut.
12. Look back over the card from recording until the real save. You should have seen, at no point before the real save, the words Salvando or salva.
13. Only if a save fails, look at the card. You should see "Não funcionou. Tente de novo." (capture.failed pt-BR.json:697), never "Salvo neste aparelho" (capture.saved pt-BR.json:719).

Result: not confirmed

#### 12. The trash ask (part 25 M2)

1. On an unsaved take, tap the trash. You should see "Remover esta gravação do Juntu? Ela ainda não foi salva em outro lugar." (capture.remove_ask.unsaved pt-BR.json:680).
2. Tap "Manter" (capture.keep pt-BR.json:682). You should see the take still there.
3. Save that take with "Salvar no celular" (export.save_to_phone pt-BR.json:174) and "Manter" (capture.keep pt-BR.json:682). You should see "Salvo neste aparelho" (capture.saved pt-BR.json:719).
4. Tap its trash. You should see "Remover esta gravação do Juntu? A cópia salva continua onde você salvou." (capture.remove_ask.saved pt-BR.json:681), with no Fotos and no Google Drive in it.

Result: not confirmed

#### 13. Take card in Chrome (parts 28, 30, 32)

1. Open Juntu's web build in Chrome, Google Drive off. You should see Juntu in Chrome, in Portuguese.
2. Record a take ("Adicionar" (app.add pt-BR.json:11), "Gravar" (capture.open pt-BR.json:633), "Gravar" (capture.record pt-BR.json:645), "Parar" (capture.stop pt-BR.json:646)). You should see its take card with "Baixar" (capture.download pt-BR.json:714) first and "Compartilhar" (app.share pt-BR.json:64) second, both whole.
3. Tap "Compartilhar" (app.share pt-BR.json:64). You should see "Pronto. Toque para compartilhar" (capture.ready_share pt-BR.json:717).
4. Tap it again and send to a chat. You should see Android's share sheet, then the chat.
5. Go back to Juntu. You should see no "Salvo neste aparelho" (capture.saved pt-BR.json:719), no "Salvou? Remover a cópia do Juntu" (capture.saved_ask pt-BR.json:718) and no "Não funcionou. Tente de novo." (capture.failed pt-BR.json:697).
6. Tap "Baixar" (capture.download pt-BR.json:714) once. You should see "Preparando" (capture.preparing pt-BR.json:715), the file in Arquivos > Downloads, then "Salvou? Remover a cópia do Juntu" (capture.saved_ask pt-BR.json:718) with "Remover" (capture.remove pt-BR.json:679) and "Manter" (capture.keep pt-BR.json:682). Only the download marks the take saved.
7. Only if the copy took longer than Chrome's tap window, look at the button. You should see "Pronto. Toque para salvar" (capture.ready_save pt-BR.json:716) on the button and no download until you tap again.

Result: not confirmed

#### 14. Export done in Chrome (part 27 M3)

1. In Chrome, export with "Este aparelho" (export.dest.device pt-BR.json:176) on. You should see "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170), with "Baixar" (app.download pt-BR.json:28) as the main button and "Compartilhar" (app.share pt-BR.json:64) under it.
2. Tap "Compartilhar" (app.share pt-BR.json:64) and share to a chat. You should see the chat, then Juntu again on Export done.
3. Tap "Fechar" (app.close pt-BR.json:20). You should see "O vídeo exportado ainda não foi salvo." (export.unsaved.title pt-BR.json:198).
4. Tap "Voltar" (export.unsaved.keep pt-BR.json:200). You should see Export done again.
5. Tap "Baixar" (app.download pt-BR.json:28). You should see the download start.
6. Tap "Fechar" (app.close pt-BR.json:20). You should see it close with no ask.

Result: not confirmed

#### 15. Back (part 29; APK, then Chrome)

1. On Export done, unsaved, press the phone's Back. You should see "O vídeo exportado ainda não foi salvo." (export.unsaved.title pt-BR.json:198) with "Voltar" (export.unsaved.keep pt-BR.json:200) and "Descartar" (export.unsaved.discard pt-BR.json:201), and Juntu still open.
2. Tap "Voltar" (export.unsaved.keep pt-BR.json:200). You should see Export done stay.
3. Press Back again. You should see the ask again.
4. Tap "Descartar" (export.unsaved.discard pt-BR.json:201). You should see the editor.
5. Open "Adicionar" (app.add pt-BR.json:11) > "Gravar" (capture.open pt-BR.json:633) and, with no take running, press Back. You should see the camera close and the Gallery.
6. Press Back again. You should see the Gallery close.
7. On the editor with nothing open, press Back. You should see Juntu leave as before.

Result: not confirmed

#### 16. Back during an export (part 31; APK, then Chrome; a clip of 10 s or more)

1. Export. You should see the ring count up with its percent.
2. While the ring counts up, press Back. You should see "Cancelar a exportação?" (export.cancel_ask.title pt-BR.json:209) with "Continuar" (export.cancel_ask.keep pt-BR.json:210) and "Cancelar" (app.cancel pt-BR.json:12), and the percent still going up.
3. Tap "Continuar" (export.cancel_ask.keep pt-BR.json:210). You should see the export end on "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170).
4. Export again and press Back twice. You should see the ask open and close, and the export run on.
5. Export again, press Back and tap "Cancelar" (app.cancel pt-BR.json:12). You should see the editor and "Exportação cancelada. Seu projeto continua igual." (app.export_cancelled pt-BR.json:33).

Result: not confirmed

#### 17. Not-saved mark (part 27 M1)

1. Make a change in the editor. You should see "Salvo" (editor.saved pt-BR.json:135) with the green check (upright on the phone, the check alone).
2. Only if a save ever fails, look at the top bar. You should see "Este aparelho não conseguiu salvar a última alteração: {error}" (app.storage_failed pt-BR.json:72) and the badge turn orange with an exclamation mark and "Não salvo" (editor.not_saved pt-BR.json:136) in its label, staying until a later change saves.

Result: not confirmed

#### 18. Drive and YouTube (parts 24 M2, 25 M1, 25 M3, 26; Drive or YouTube connected)

1. Open a Project with a clip made on another device. You should see the clip show "Vídeo vindo do Drive" (sync.clip_waiting pt-BR.json:780).
2. Wait while it syncs. You should see "Enviando" (sync.short.syncing pt-BR.json:765), then "Sincronizado" (sync.state.synced pt-BR.json:759).
3. On Export done, after saving the Short to the phone, tap "Enviar para o YouTube" (upload.action pt-BR.json:547) and start the upload. You should see the upload start.
4. While it sends, tap "Fechar" (app.close pt-BR.json:20). You should see it close with no ask, and the bar go on with "Enviando para o YouTube… {percent}%" (upload.progress pt-BR.json:557).
5. Turn airplane mode on. You should see "Você está sem internet. Suas edições estão salvas, enviamos quando a conexão voltar." (error.offline pt-BR.json:166).
6. Close Juntu, turn airplane mode off, and open Juntu again. You should see the upload go on, then "O YouTube está preparando seu Short…" (upload.processing pt-BR.json:563).
7. Tap "Fechar" (app.close pt-BR.json:20) on Export done while an upload is still writing its copy. You should see the ask "O envio ainda não terminou." (export.unsaved.uploading_title pt-BR.json:202) / "Se fechar agora e o envio falhar, você precisa exportar de novo." (export.unsaved.uploading_body pt-BR.json:203).

Result: not confirmed

#### 19. Chip rows (part 24 M4)

1. Tap "Música" (editor.tool.music pt-BR.json:139) > "Biblioteca de músicas" (music.from_library pt-BR.json:421). You should see the music library open with the chip rows "Gênero" (music.genre pt-BR.json:424) and "Clima" (music.feel pt-BR.json:397).
2. Look at the right end of the "Gênero" (music.genre pt-BR.json:424) row, after "Todos os gêneros" (music.all_genres pt-BR.json:393), and of the "Clima" (music.feel pt-BR.json:397) row. You should see a chip fading under the edge.
3. Close it and open "Efeitos sonoros" (sfx.title pt-BR.json:500). You should see, after "Todos os pacotes" (sfx.all_packs pt-BR.json:489), the same fading chip.

Result: not confirmed

#### 20. Wi-Fi ask, waiting and resuming (parts 35, 38a, 38c, 38d)

Setup: APK, Google Drive connected, "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) on, Wi-Fi off and mobile data on.

1. Tap "Adicionar" (app.add pt-BR.json:11), then "Gravar" (capture.open pt-BR.json:633). You should see the top read "Salvar em: Google Drive" (capture.dest.drive pt-BR.json:636).
2. Record and stop. You should see "Enviar este vídeo ao Google Drive agora? Ele tem {size}, cerca de 60 MB por minuto. Sua resposta vale para esta visita." (capture.up.ask pt-BR.json:752) with "Enviar agora" (capture.up.now pt-BR.json:750) and "Esperar o Wi-Fi" (capture.up.wait pt-BR.json:751).
3. Tap the shutter. You should see the ask close, the card read "Aguardando Wi-Fi" (capture.up.wifi pt-BR.json:745), and no recording start.
4. Tap the shutter again, then "Parar" (capture.stop pt-BR.json:646). You should see a second take recorded.
5. Close the camera. You should see, under "Gravar" (capture.open pt-BR.json:633), "# gravações aguardando" (capture.waiting pt-BR.json:709) (# is the number) while takes wait for Drive (one take: "# gravação aguardando" (capture.waiting pt-BR.json:709) (# is the number)).
6. Within the hour, with Juntu open, turn Wi-Fi on. You should see the cards go to "Enviando {percent}%" (capture.up.sending pt-BR.json:742) and then "No Drive" (capture.up.in_drive pt-BR.json:744) with no tap, the videos in Google Drive in Juntu/Captures, and the count under "Gravar" (capture.open pt-BR.json:633) go away.
7. Record another video while on Wi-Fi. You should see no question, and the card go to "No Drive" (capture.up.in_drive pt-BR.json:744) by itself.
8. Back on mobile data, record again and tap "Enviar agora" (capture.up.now pt-BR.json:750) in the question. You should see the question close and the card go to "Enviando {percent}%" (capture.up.sending pt-BR.json:742) and "No Drive" (capture.up.in_drive pt-BR.json:744) with no second tap, never "Aguardando Wi-Fi" (capture.up.wifi pt-BR.json:745).
9. Look back over every screen used above. You should have seen, nowhere on the Redmi, "Enviar depois" (sync.later pt-BR.json:755) or "Aguardando: toque em Enviar agora no Wi-Fi" (capture.up.wifi_tap pt-BR.json:746).

Result: not confirmed

#### 21. Upload float (part 38b; Chrome or the APK, Google Drive connected; a Project with a clip)

1. Tap "Exportar" (export.action pt-BR.json:168). You should see "Salvar em" (export.dest.title pt-BR.json:175).
2. With "Google Drive" (export.dest.drive pt-BR.json:177) on, tap "Exportar" (export.action pt-BR.json:168). You should see the Short being made, then Export done with "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
3. Tap "Fechar" (app.close pt-BR.json:20) on Export done. You should see the Drive bar stay at the bottom.
4. Tap its "Cancelar" (app.cancel pt-BR.json:12). You should see "Cancelar o envio?" (upload.cancel_ask.title pt-BR.json:574) and "A cópia guardada para o envio será apagada e você precisará exportar de novo." (upload.cancel_ask.body pt-BR.json:575) with "Voltar" (export.unsaved.keep pt-BR.json:200) and "Cancelar envio" (upload.cancel_ask.stop pt-BR.json:576).
5. Tap "Voltar" (export.unsaved.keep pt-BR.json:200). You should see the upload go on.
6. Only if the bar ever says "O envio parou. Seu Short está seguro no Juntu. Tente de novo." (upload.failed pt-BR.json:565), look at its buttons. You should see "Tentar de novo" (upload.retry pt-BR.json:570), "Descartar" (export.unsaved.discard pt-BR.json:201) and "Fechar" (app.close pt-BR.json:20).
7. Only in that case, tap "Descartar" (export.unsaved.discard pt-BR.json:201). You should see "Apagar a cópia guardada?" (upload.discard_ask.title pt-BR.json:571) / "Você precisará exportar de novo." (upload.discard_ask.body pt-BR.json:572) with "Voltar" (export.unsaved.keep pt-BR.json:200) and "Apagar" (upload.discard_ask.delete pt-BR.json:573). ("Fechar" (app.close pt-BR.json:20) on that bar hides it with no question.)
8. With YouTube: wait until the bar says "O YouTube está preparando seu Short…" (upload.processing pt-BR.json:563). You should see "Fechar" (app.close pt-BR.json:20), not "Cancelar" (app.cancel pt-BR.json:12).
9. Tap "Fechar" (app.close pt-BR.json:20). You should see the bar hide, and the Short stay on the channel.

Result: not confirmed

#### 22. Full store (part 38c; APK, Drive off)

1. Tap "Adicionar" (app.add pt-BR.json:11), then "Gravar" (capture.open pt-BR.json:633). You should see the top read "Gravações ficam no Juntu" (capture.dest.device pt-BR.json:637).
2. Record a short take and close the camera. You should see the "Gravar" (capture.open pt-BR.json:633) button with no "# gravação aguardando" (capture.waiting pt-BR.json:709) (# is the number) under it.
3. Only if the store is ever full, tap the shutter. You should see "O Juntu guarda {count, plural, one {# gravação} other {# gravações}} e está cheio (2 GB). Salve ou adicione ao Projeto e remova algumas para gravar mais." (capture.held_full.device pt-BR.json:694) (# is the number), never "{count, plural, one {# gravação aguarda} other {# gravações aguardam}} o envio. Envie ou remova algumas para gravar mais." (capture.held_full pt-BR.json:693) (# is the number). (Check 33 fills it on purpose.)

Result: not confirmed

#### 23. Drive-only export that never started (part 39a; Chrome or the APK, Google Drive connected; a Project with a clip)

1. Close Juntu fully and open it again (Drive keeps no token over a relaunch). You should see Juntu open again (not confirmed: on the editor or the last Project).
2. Tap "Exportar" (export.action pt-BR.json:168). You should see "Salvar em" (export.dest.title pt-BR.json:175).
3. Turn "Este aparelho" (export.dest.device pt-BR.json:176) off and keep "Google Drive" (export.dest.drive pt-BR.json:177) on. You should see "Este aparelho" (export.dest.device pt-BR.json:176) off and "Google Drive" (export.dest.drive pt-BR.json:177) on.
4. Tap "Exportar" (export.action pt-BR.json:168). You should see the Short being made, and maybe a Google window asking for the account (Google's screen).
5. If a Google window opens, close it without choosing the account. You should see Juntu again, with the Short still being made (not confirmed).
6. Wait until the Short is made. You should see Export done show "O Google Drive precisa que você entre de novo." (sync.reconnect pt-BR.json:758).
7. Tap "Fechar" (app.close pt-BR.json:20). You should see "O vídeo exportado ainda não foi salvo." (export.unsaved.title pt-BR.json:198) and "Se fechar agora, você precisa exportar de novo. Seu projeto continua salvo." (export.unsaved.body pt-BR.json:199) with "Voltar" (export.unsaved.keep pt-BR.json:200) and "Descartar" (export.unsaved.discard pt-BR.json:201).
8. Tap "Voltar" (export.unsaved.keep pt-BR.json:200). You should see Export done still there.
9. Tap "Fechar" (app.close pt-BR.json:20). You should see the same question.
10. Tap "Descartar" (export.unsaved.discard pt-BR.json:201). You should see the bar at the bottom read "O envio não começou. Exporte de novo para enviar ao Google Drive." (export.drive.not_started pt-BR.json:186) with "Exportar de novo" (export.drive.export_again pt-BR.json:187) and "Fechar" (app.close pt-BR.json:20).
11. Tap "Exportar de novo" (export.drive.export_again pt-BR.json:187). You should see the bar go and "Salvar em" (export.dest.title pt-BR.json:175) open with "Google Drive" (export.dest.drive pt-BR.json:177) on.
12. Tap "Exportar" (export.action pt-BR.json:168) and choose the account if the Google window asks. You should see "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) and then "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180).
13. Nothing to do here: if the Google window did not open in step 5 (the token was still good), the failure cannot be caused. You should then see the upload go on and "Fechar" (app.close pt-BR.json:20) ask nothing.

Result: not confirmed

#### 24. Wi-Fi lost mid-upload (part 39b; Chrome or the APK, Google Drive connected, "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) on, on Wi-Fi)

1. Tap "Adicionar" (app.add pt-BR.json:11), then "Gravar" (capture.open pt-BR.json:633). You should see the camera open, with "Salvar em: Google Drive" (capture.dest.drive pt-BR.json:636) at the top.
2. Record a video of a minute or more and stop it. You should see no question and the new card read "Enviando {percent}%" (capture.up.sending pt-BR.json:742).
3. While it is under about 50%, turn Wi-Fi off (mobile data on). You should see the card stop and read "Aguardando Wi-Fi" (capture.up.wifi pt-BR.json:745) within one piece, and the percent not move.
4. Turn Wi-Fi on again. You should see the card go on from about where it stopped (not from 0%) and then "No Drive" (capture.up.in_drive pt-BR.json:744), with no tap, and one video (not two) in Google Drive in Juntu/Captures.
5. Close the camera and tap "Exportar" (export.action pt-BR.json:168). You should see "Salvar em" (export.dest.title pt-BR.json:175).
6. Keep "Google Drive" (export.dest.drive pt-BR.json:177) on and tap "Exportar" (export.action pt-BR.json:168). You should see the Short being made, then Export done with "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
7. While Export done reads "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179), turn Wi-Fi off. You should see "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185) with "Enviar agora" (export.drive.upload_now pt-BR.json:184).
8. Turn Wi-Fi on. You should see it go on and then "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180).
9. With Wi-Fi off from the start, record a take and answer the question with "Enviar agora" (capture.up.now pt-BR.json:750). You should see it send on mobile data to "No Drive" (capture.up.in_drive pt-BR.json:744) without stopping.

Result: not confirmed

#### 25. A waiting Drive export hides on Close; the cancel ask (part 39c)

Setup: Chrome or the APK, Google Drive connected, "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) on, on mobile data with Wi-Fi off; a Project with a clip.

1. Tap "Exportar" (export.action pt-BR.json:168). You should see "Salvar em" (export.dest.title pt-BR.json:175).
2. Keep "Google Drive" (export.dest.drive pt-BR.json:177) on and tap "Exportar" (export.action pt-BR.json:168). You should see the Short being made, then Export done asking "Enviar {size} para o Google Drive agora? Se você estiver usando dados móveis, isso usa o seu plano." (export.drive.ask pt-BR.json:183).
3. Tap "Fechar" (app.close pt-BR.json:20) on Export done. You should see the bar at the bottom ask the same with "Enviar agora" (export.drive.upload_now pt-BR.json:184), "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754), "Descartar" (export.unsaved.discard pt-BR.json:201) and "Fechar" (app.close pt-BR.json:20).
4. Tap "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754). You should see "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185) with "Enviar agora" (export.drive.upload_now pt-BR.json:184), "Descartar" (export.unsaved.discard pt-BR.json:201) and "Fechar" (app.close pt-BR.json:20).
5. Tap "Fechar" (app.close pt-BR.json:20). You should see the bar go with no question and the Drive button show its tap mark.
6. Tap the Drive button. You should see the row "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185).
7. Close the sheet and turn Wi-Fi on. You should see the bar come back with "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) and "Cancelar" (app.cancel pt-BR.json:12), then "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180).
8. Turn Wi-Fi off again and repeat steps 1 to 4, so a waiting bar shows. You should see "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185) on the bar.
9. Tap "Descartar" (export.unsaved.discard pt-BR.json:201). You should see "Apagar a cópia guardada?" (upload.discard_ask.title pt-BR.json:571) / "Você precisará exportar de novo." (upload.discard_ask.body pt-BR.json:572) with "Voltar" (export.unsaved.keep pt-BR.json:200) and "Apagar" (upload.discard_ask.delete pt-BR.json:573).

Result: not confirmed

#### 26. The APK reports Wi-Fi (part 39d)

Setup: the APK, Google Drive connected, "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) on (the default). Needs WebView debugging, which stays on in this test APK.

1. Open Juntu on Wi-Fi. You should see Juntu open (not confirmed: on the editor or the last Project).
2. Connect the phone by USB (USB debugging on in the developer options). You should see the phone show that USB debugging is connected (not confirmed).
3. On a computer, open `chrome://inspect`. You should see the Redmi listed, with Juntu's WebView under it (not confirmed).
4. Click inspect under Juntu's WebView. You should see Chrome's DevTools open on the computer for Juntu (not confirmed).
5. In its Console type `navigator.connection.type`. You should see `wifi`.
6. Turn Wi-Fi off with mobile data on and type it again. You should see `cellular` (not `unknown` and not `undefined`).
7. Still on mobile data, tap the Drive button ("Google Drive" (drive.title pt-BR.json:116)). You should see the switch "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) with no help line under it (never "O Juntu não consegue ver se este aparelho está no Wi-Fi. Com isto ligado, os vídeos só vão para o Drive quando você toca em Enviar agora ou Sincronizar agora. Desligue se não usa dados móveis." (sync.wifi_only.help pt-BR.json:779)).
8. Export to Drive on mobile data. You should see "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754) offered, not "Enviar depois" (sync.later pt-BR.json:755).
9. Open Configurações > Apps > Juntu > Permissões (wording not confirmed). You should see nothing new there (this APK's one new permission, VIBRATE, is a normal permission that Android does not list or ask for).

Result: not confirmed

#### 27. Drive export paused for a sign-in or the connection (part 39e)

Setup: Chrome or the APK, Google Drive connected, "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) on, on mobile data with Wi-Fi off; a Project with a clip.

1. Tap "Exportar" (export.action pt-BR.json:168). You should see "Salvar em" (export.dest.title pt-BR.json:175).
2. Keep "Google Drive" (export.dest.drive pt-BR.json:177) on and tap "Exportar" (export.action pt-BR.json:168). You should see the Short being made, then Export done asking "Enviar {size} para o Google Drive agora? Se você estiver usando dados móveis, isso usa o seu plano." (export.drive.ask pt-BR.json:183).
3. Tap "Fechar" (app.close pt-BR.json:20) on Export done. You should see the bar at the bottom ask the same, with "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754).
4. Tap "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754) on the bar. You should see "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185).
5. Close Juntu fully and open it again. You should see Juntu open again (not confirmed: with or without the bar).
6. Turn Wi-Fi on. You should see the bar read "O Google Drive precisa que você entre de novo." (sync.reconnect pt-BR.json:758) with "Conectar ao Google Drive" (drive.connect pt-BR.json:97), "Descartar" (export.unsaved.discard pt-BR.json:201) and "Fechar" (app.close pt-BR.json:20), never "Cancelar" (app.cancel pt-BR.json:12).
7. Tap "Fechar" (app.close pt-BR.json:20). You should see the bar go with no question and the Drive button show its tap mark.
8. Tap the Drive button. You should see the row "Seu Short está esperando você entrar no Google Drive. Toque para entrar." (export.drive.row_signin pt-BR.json:188).
9. Tap that row. You should see Google's window ask for the account (Google's screen).
10. Choose the account. You should see the bar come back with "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) and "Cancelar" (app.cancel pt-BR.json:12), then "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180).
11. Look back over this check. "O envio do seu Short parou. Toque para continuar de onde parou." (export.drive.row_stopped pt-BR.json:189) shows only after six failures in a row and cannot be caused on purpose. You should have seen it nowhere during this check.

Result: not confirmed

#### 28. The offline line follows the job's Wi-Fi rule (parts 39e to 39g)

Setup: Chrome or the APK, Google Drive connected, on Wi-Fi; in the Drive sheet keep "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) on; a Project with a clip.

1. Tap "Exportar" (export.action pt-BR.json:168). You should see "Salvar em" (export.dest.title pt-BR.json:175).
2. Keep "Google Drive" (export.dest.drive pt-BR.json:177) on and tap "Exportar" (export.action pt-BR.json:168). You should see the Short being made, then Export done with "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
3. Tap "Fechar" (app.close pt-BR.json:20) on Export done. You should see Export done close and the bar at the bottom read "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
4. While the bar reads "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179), turn on airplane mode. You should see "Você está sem internet. Suas edições estão salvas, enviamos quando o Wi-Fi voltar." (error.offline_wifi pt-BR.json:167) with "Descartar" (export.unsaved.discard pt-BR.json:201) and "Fechar" (app.close pt-BR.json:20).
5. Tap "Fechar" (app.close pt-BR.json:20). You should see the bar go.
6. Tap the Drive button. You should see the line "Seu Short será enviado ao Google Drive quando o Wi-Fi voltar." (export.drive.row_offline_wifi pt-BR.json:191), which is not a button.
7. Close the sheet and turn airplane mode off with Wi-Fi on. You should see the bar come back sending and then "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180).
8. Now a tapped send: turn Wi-Fi off with mobile data on. You should see the phone on mobile data, with no Wi-Fi (not confirmed).
9. Export the same way (steps 1 to 3). You should see the bar's "Enviar {size} para o Google Drive agora? Se você estiver usando dados móveis, isso usa o seu plano." (export.drive.ask pt-BR.json:183).
10. On the bar, tap "Enviar agora" (export.drive.upload_now pt-BR.json:184). You should see "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) on the bar.
11. While it reads "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179), turn on airplane mode. You should see "Você está sem internet. Suas edições estão salvas, enviamos quando a conexão voltar." (error.offline pt-BR.json:166).
12. Tap "Fechar" (app.close pt-BR.json:20), then the Drive button. You should see the Drive sheet's line "Seu Short será enviado ao Google Drive quando a conexão voltar." (export.drive.row_offline pt-BR.json:190).
13. Close the sheet and turn airplane mode off (mobile data). You should see it go on and end with "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180) without Wi-Fi.
14. Turn "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) off and do steps 1 to 6 again. You should see both texts always as "Você está sem internet. Suas edições estão salvas, enviamos quando a conexão voltar." (error.offline pt-BR.json:166) and "Seu Short será enviado ao Google Drive quando a conexão voltar." (export.drive.row_offline pt-BR.json:190).
15. Look back at step 4. If there the bar read "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185) instead, the phone reported airplane mode as a known network that is not Wi-Fi before the upload noticed it was offline (part 39g's low); write it down. You should have seen, in the normal case, the text of step 4 and not this one.

Result: not confirmed

#### 29. A new export asks before it replaces an earlier Short (part 40a)

Setup: Chrome or the APK, Google Drive connected, "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) on, on mobile data with Wi-Fi off; a Project with a clip.

1. Tap "Exportar" (export.action pt-BR.json:168). You should see "Salvar em" (export.dest.title pt-BR.json:175).
2. Keep "Google Drive" (export.dest.drive pt-BR.json:177) on and tap "Exportar" (export.action pt-BR.json:168). You should see the Short being made, then Export done asking "Enviar {size} para o Google Drive agora? Se você estiver usando dados móveis, isso usa o seu plano." (export.drive.ask pt-BR.json:183).
3. Tap "Fechar" (app.close pt-BR.json:20) on Export done. You should see the bar at the bottom ask the same, with "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754).
4. Tap "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754) on the bar. You should see "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185).
5. Tap "Fechar" (app.close pt-BR.json:20) on the bar. You should see the bar go with no question.
6. Tap "Exportar" (export.action pt-BR.json:168) again and, with "Google Drive" (export.dest.drive pt-BR.json:177) on, "Exportar" (export.action pt-BR.json:168) in "Salvar em" (export.dest.title pt-BR.json:175). You should see "Um Short anterior ainda não chegou ao Google Drive." (export.drive.replace.title pt-BR.json:194) and "Exportar este agora apaga o anterior." (export.drive.replace.body pt-BR.json:195) with "Enviar o anterior primeiro" (export.drive.replace.send_first pt-BR.json:196) and "Apagar o anterior" (export.drive.replace.delete pt-BR.json:197), and no export running.
7. Tap "Enviar o anterior primeiro" (export.drive.replace.send_first pt-BR.json:196). You should see "Salvar em" (export.dest.title pt-BR.json:175) close and the Google Drive sheet ("Google Drive" (drive.title pt-BR.json:116)) open with the row "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185).
8. Close the sheet, tap "Exportar" (export.action pt-BR.json:168), "Exportar" (export.action pt-BR.json:168) again, and on the question press the phone's Back. You should see the same sheet with that row.
9. Press Back again. You should see the sheet close and Juntu stay open.
10. Tap "Exportar" (export.action pt-BR.json:168), "Exportar" (export.action pt-BR.json:168), then "Apagar o anterior" (export.drive.replace.delete pt-BR.json:197). You should see the new Short being made, then Export done asking "Enviar {size} para o Google Drive agora? Se você estiver usando dados móveis, isso usa o seu plano." (export.drive.ask pt-BR.json:183) for the new Short.
11. Tap "Fechar" (app.close pt-BR.json:20), tap "Exportar" (export.action pt-BR.json:168), turn "Google Drive" (export.dest.drive pt-BR.json:177) off in "Salvar em" (export.dest.title pt-BR.json:175) and tap "Exportar" (export.action pt-BR.json:168). You should see "Exportar" (export.action pt-BR.json:168) ask nothing.

Result: not confirmed

#### 30. The done float and Juntu/Exports (part 40b; Chrome or the APK, Google Drive connected, on Wi-Fi)

1. Tap "Exportar" (export.action pt-BR.json:168). You should see "Salvar em" (export.dest.title pt-BR.json:175).
2. Keep "Google Drive" (export.dest.drive pt-BR.json:177) on and tap "Exportar" (export.action pt-BR.json:168). You should see the Short being made, then Export done with "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
3. Wait on Export done until the upload ends. You should see "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180) and "Abrir a pasta Juntu/Exports" (export.drive.open_exports pt-BR.json:181).
4. Tap "Abrir a pasta Juntu/Exports" (export.drive.open_exports pt-BR.json:181). You should see Google Drive open on the Exports folder inside Juntu with the Short in it.
5. Go back to Juntu and tap "Fechar" (app.close pt-BR.json:20). You should see no Drive bar.
6. Export again (a long Short). You should see Export done with "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) running.
7. Tap "Fechar" (app.close pt-BR.json:20) on Export done while it runs. You should see Export done close and the Drive bar keep counting at the bottom.
8. Keep editing until the upload ends. You should see a bar with "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180), "Abrir a pasta Juntu/Exports" (export.drive.open_exports pt-BR.json:181) and "Fechar" (app.close pt-BR.json:20).
9. Close Juntu (swipe it away) and open it again. You should see the same bar once more.
10. Tap "Fechar" (app.close pt-BR.json:20). You should see the bar go.
11. Close and open Juntu again. You should see no bar.
12. In the Google Drive sheet ("Google Drive" (drive.title pt-BR.json:116)), tap "Abrir a pasta Juntu" (drive.open_folder pt-BR.json:118). You should see the Juntu folder itself open.

Result: not confirmed

#### 31. Close with both switches on (part 40c; Chrome or the APK, Google Drive connected, on Wi-Fi; a clip long enough that the upload takes some seconds)

1. Tap "Exportar" (export.action pt-BR.json:168). You should see "Salvar em" (export.dest.title pt-BR.json:175).
2. Turn on both "Este aparelho" (export.dest.device pt-BR.json:176) and "Google Drive" (export.dest.drive pt-BR.json:177). You should see both switches on.
3. Tap "Exportar" (export.action pt-BR.json:168). You should see the Short being made, then Export done with "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
4. While it shows "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179), without tapping "Salvar no celular" (export.save_to_phone pt-BR.json:174) (APK) or "Baixar" (app.download pt-BR.json:28) (Chrome), tap "Fechar" (app.close pt-BR.json:20). You should see "O vídeo exportado ainda não foi salvo." (export.unsaved.title pt-BR.json:198) and "O Short ainda vai para o Google Drive, mas não foi salvo neste aparelho." (export.unsaved.device_drive_body pt-BR.json:205) with "Voltar" (export.unsaved.keep pt-BR.json:200) and "Fechar e manter o envio" (export.unsaved.close_keep_drive pt-BR.json:208).
5. Tap "Voltar" (export.unsaved.keep pt-BR.json:200). You should see Export done still there, the upload going on.
6. Tap "Fechar" (app.close pt-BR.json:20), then "Fechar e manter o envio" (export.unsaved.close_keep_drive pt-BR.json:208). You should see Export done close and the bar keep "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179), then "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180).
7. Export again the same way and wait on Export done until "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180) shows. You should see the upload end on Export done.
8. Tap "Fechar" (app.close pt-BR.json:20). You should see "O vídeo ainda não foi salvo neste aparelho." (export.unsaved.device_title pt-BR.json:204) and "O Short já está no Google Drive, mas não foi salvo neste aparelho." (export.unsaved.device_drive_done_body pt-BR.json:207) with "Voltar" (export.unsaved.keep pt-BR.json:200) and "Fechar" (app.close pt-BR.json:20).
9. Tap "Voltar" (export.unsaved.keep pt-BR.json:200), then "Salvar no celular" (export.save_to_phone pt-BR.json:174) (or "Baixar" (app.download pt-BR.json:28)). You should see the Short saved.
10. Tap "Fechar" (app.close pt-BR.json:20). You should see Export done close with no question.
11. Export once more with "Este aparelho" (export.dest.device pt-BR.json:176) off (only Google Drive) and, with the upload going, tap "Fechar" (app.close pt-BR.json:20). You should see "Fechar" (app.close pt-BR.json:20) ask nothing.
12. Only if the Google account's Drive is really full: the bar says "Seu Google Drive está cheio. Seus projetos estão seguros aqui; libere espaço no Drive para sincronizar de novo." (sync.drive_full pt-BR.json:757). Tap "Fechar" (app.close pt-BR.json:20) on the bar and open the Google Drive sheet ("Google Drive" (drive.title pt-BR.json:116)). You should see the row "O Google Drive está cheio. Libere espaço no Drive e toque para tentar de novo." (export.drive.row_drive_full pt-BR.json:193); after freeing space in Drive, tapping it sends the Short.
13. Look back over this check. "O envio para o Google Drive não começou. Tente de novo." (export.drive.failed_retry pt-BR.json:192) cannot be caused by hand. You should have seen it nowhere.

Result: not confirmed

#### 32. No float over a sheet (part 40d; Chrome or the APK, Google Drive connected, on Wi-Fi)

1. Tap "Exportar" (export.action pt-BR.json:168). You should see "Salvar em" (export.dest.title pt-BR.json:175).
2. Turn "Este aparelho" (export.dest.device pt-BR.json:176) off and keep "Google Drive" (export.dest.drive pt-BR.json:177) on. You should see "Este aparelho" (export.dest.device pt-BR.json:176) off and "Google Drive" (export.dest.drive pt-BR.json:177) on.
3. Tap "Exportar" (export.action pt-BR.json:168). You should see the Short being made, then Export done with "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
4. Tap "Fechar" (app.close pt-BR.json:20) while "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) runs. You should see the bar with that line and "Cancelar" (app.cancel pt-BR.json:12).
5. Tap "Exportar" (export.action pt-BR.json:168) in the editor. You should see "Salvar em" (export.dest.title pt-BR.json:175) with no bar over it, and its "Exportar" (export.action pt-BR.json:168) button whole at the bottom.
6. Tap that "Exportar" (export.action pt-BR.json:168). You should see "Um Short anterior ainda não chegou ao Google Drive." (export.drive.replace.title pt-BR.json:194) with "Enviar o anterior primeiro" (export.drive.replace.send_first pt-BR.json:196).
7. Tap "Enviar o anterior primeiro" (export.drive.replace.send_first pt-BR.json:196). You should see the Google Drive sheet ("Google Drive" (drive.title pt-BR.json:116)) with the line "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) and no bar over it.
8. Close the sheet. You should see the bar back, still counting, and when it ends "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180) with "Abrir a pasta Juntu/Exports" (export.drive.open_exports pt-BR.json:181) and "Fechar" (app.close pt-BR.json:20).
9. Tap a clip and open "Volume" (editor.tool.volume pt-BR.json:148). You should see no bar while the panel is open.
10. Close the panel. You should see the bar back.

Result: not confirmed

#### 33. The 2 GB cap (part 41a, sizes as part 45b; Chrome or the APK, about 1.9 GB of takes held in Juntu, Google Drive off or nothing waiting)

1. Open the camera ("Adicionar" (app.add pt-BR.json:11), then "Gravar" (capture.open pt-BR.json:633)). You should see the live picture and the chip "Duração: {value}" (capture.limit pt-BR.json:655).
2. Set "Duração: {value}" (capture.limit pt-BR.json:655) to "Sem limite" (capture.no_limit pt-BR.json:657). You should see the chip read Duração: Sem limite, and the line "{used} de {cap} usados, cerca de {left} restantes" (capture.cap pt-BR.json:665), read for example as 1,9 GB de 2 GB usados with a comma.
3. Tap "Gravar" (capture.record pt-BR.json:645). You should see the take record and the line count down.
4. Keep recording until {left} reaches 0:00. You should see the take stop by itself, "Parou porque o Juntu está cheio (2 GB). A gravação ficou no Juntu." (capture.stopped_cap pt-BR.json:686), and a new take card that plays to its end.
5. Tap "Gravar" (capture.record pt-BR.json:645) again. You should see "O Juntu guarda {count, plural, one {# gravação} other {# gravações}} e está cheio (2 GB). Salve ou adicione ao Projeto e remova algumas para gravar mais." (capture.held_full.device pt-BR.json:694) (# is the number) with the line at cerca de 0:00 restantes ("{used} de {cap} usados, cerca de {left} restantes" (capture.cap pt-BR.json:665) with {left} = 0:00).
6. Remove one take with its trash and "Remover" (capture.remove pt-BR.json:679). You should see the line show minutes again.
7. Tap "Gravar" (capture.record pt-BR.json:645). You should see it record, and never "está cheio" (from "O Juntu guarda {count, plural, one {# gravação} other {# gravações}} e está cheio (2 GB). Salve ou adicione ao Projeto e remova algumas para gravar mais." (capture.held_full.device pt-BR.json:694) (# is the number)) while the line shows minutes.

Result: not confirmed

#### 34. A second music track (parts 41b, 41e; a Short of about 0:14 with one clip)

1. Tap "Música" (editor.tool.music pt-BR.json:139), "Biblioteca de músicas" (music.from_library pt-BR.json:421), pick a song longer than the Short, then "Adicionar ao Projeto" (music.save pt-BR.json:456). You should see ""{title}" adicionada. O crédito foi salvo junto." (music.added pt-BR.json:390) and the track from 0:00.
2. Move the line to about 0:05 and add a second library song the same way. You should see ""{title}" adicionada, com o crédito. A música anterior foi cortada na linha. Desfazer volta como estava." (music.added_cut pt-BR.json:391) with "Desfazer" (editor.tool.undo pt-BR.json:147) in the toast, the first track ending at 0:05 and the new one starting there.
3. Play from the start. You should hear the second song from 0:05 (and, once exported, find it in the video).
4. Tap "Desfazer" (editor.tool.undo pt-BR.json:147). You should see the second track gone and the first one whole again.
5. Add it again (line at 0:05), then move the line to about 0:02 and add an MP3 with "MP3 dos Arquivos" (music.from_files pt-BR.json:419). You should see "A música anterior foi cortada na linha. Desfazer volta como estava." (music.cut pt-BR.json:396) with "Desfazer" (editor.tool.undo pt-BR.json:147).
6. Put the line at 0:00 and add a third library song. You should see "Já tem música da linha até o fim do Short. Mova a linha para onde a nova música deve começar." (music.covered pt-BR.json:395) and no new track.
7. Still at 0:00, add a song from the Gallery ("Adicionar" (app.add pt-BR.json:11), the "Biblioteca" (app.library pt-BR.json:45) tab, the song, "Adicionar # clipe" (gallery.add pt-BR.json:217) (# is the number)). You should see the same "Já tem música da linha até o fim do Short. Mova a linha para onde a nova música deve começar." (music.covered pt-BR.json:395) and no new track.
8. With 8bit Dungeon Level (3:37) alone from 0:00, put the line at 0:05 and add another library song. You should see "Seu Short chegou a 3:00. Encurte um clipe para adicionar mais." (app.full pt-BR.json:38), never "adicionada" (from ""{title}" adicionada. O crédito foi salvo junto." (music.added pt-BR.json:390)), and no new track.

Result: not confirmed

#### 35. A full phone during a take (parts 41c, 41d, 41f; Chrome or the APK, about 200 to 300 MB free, Google Drive off, few takes held)

1. Open the camera and set "Duração: {value}" (capture.limit pt-BR.json:655) to "Sem limite" (capture.no_limit pt-BR.json:657). You should see "{used} de {cap} usados, cerca de {left} até este aparelho ficar cheio" (capture.cap_device pt-BR.json:666).
2. Tap "Gravar" (capture.record pt-BR.json:645). You should see the take record, never "Não há espaço suficiente neste aparelho para gravar." (capture.no_space pt-BR.json:695) while the line shows minutes.
3. Let it run (or fill the phone with a large download in another app). You should see the line count down, and the take stop by itself with "Parou porque este aparelho está quase cheio. A gravação ficou no Juntu." (capture.stopped_space pt-BR.json:685), never "A gravação parou por um erro. O que foi gravado ficou no Juntu." (capture.stopped_error pt-BR.json:687), and a new take card about as long as it recorded.
4. Tap "Adicionar ao Projeto" (capture.add_project pt-BR.json:710) on that card. You should see "Adicionado ao Projeto." (capture.added pt-BR.json:712).
5. Close the camera and play. You should see the take play to its end.
6. Open the camera and tap "Gravar" (capture.record pt-BR.json:645) again. You should see "Não há espaço suficiente neste aparelho para gravar." (capture.no_space pt-BR.json:695) with the line at {left} = 0:00 ("{used} de {cap} usados, cerca de {left} até este aparelho ficar cheio" (capture.cap_device pt-BR.json:666)) and no new card.
7. Free some space, then close and open the camera. You should see minutes on the line again.
8. Tap "Gravar" (capture.record pt-BR.json:645). You should see it record.
9. Only if a take ever stops with "A gravação parou por um erro. O que foi gravado ficou no Juntu." (capture.stopped_error pt-BR.json:687), play its card. You should see its card there, playing to where it stopped. "A gravação parou por um erro. Nada ficou no Juntu." (capture.error_nothing pt-BR.json:696) comes only with no new card.

Result: not confirmed

#### 36. A failed save on a nearly full phone (review 25 L3, accepted low 73)

1. While the phone is nearly full from check 35, save a Short bigger than the free space from Export done ("Salvar no celular" (export.save_to_phone pt-BR.json:174)), or a take from its card. You should see the save begin (on a take card, "Preparando" (capture.preparing pt-BR.json:715)), then fail (on a take card "Não funcionou. Tente de novo." (capture.failed pt-BR.json:697); on Export done the error line, accepted low 27) and no new item in Galeria.
2. Check the free space in Configurações > Apps > Juntu > Armazenamento and in Configurações > Armazenamento (wording not confirmed). You should see Juntu's storage figure and the phone's free space; the free space may look lower than expected, because the half-written file may keep its space hidden for about a week (Android removes pending items itself) (not confirmed).
3. Free more space than the Short needs before you try again, and write down what the figures show. You should see the free space in Configurações > Armazenamento (wording not confirmed) grow by what you freed.

Result: not confirmed

#### 37. A take cut off by a kill is recovered (part 42a, with 44a's start guard)

1. Open "Gravar" (capture.open pt-BR.json:633). You should see the live picture.
2. Tap "Gravar" (capture.record pt-BR.json:645) and record about 30 seconds. You should see the time count up to about 0:30.
3. Without "Parar" (capture.stop pt-BR.json:646), swipe Juntu away from Recents. You should see Juntu gone from Recents.
4. Open Juntu again. You should see, at the bottom of the editor, "Uma gravação interrompida foi recuperada até o último segundo salvo." (capture.cutoff_kept pt-BR.json:688) with "Fechar" (app.close pt-BR.json:20).
5. Tap "Fechar" (app.close pt-BR.json:20). You should see the message go.
6. Open "Gravar" (capture.open pt-BR.json:633). You should see a new card "Gravação {n}" (capture.take.title pt-BR.json:673) with its picture and a length a few seconds short of 30 s at most, and it plays.
7. Close and open Juntu again. You should see no message.
8. Open "Gravar" (capture.open pt-BR.json:633), tap "Gravar" (capture.record pt-BR.json:645) and swipe Juntu away within 2 seconds. You should see Juntu gone from Recents.
9. Open Juntu again (the next start). You should see "Uma gravação interrompida não pôde ser recuperada." (capture.cutoff_lost pt-BR.json:689) and no new card.
10. Open "Gravar" (capture.open pt-BR.json:633), tap "Gravar" (capture.record pt-BR.json:645) and at once "Fechar" (capture.close pt-BR.json:635) (or Back). You should see the camera close.
11. Swipe Juntu away and open it. You should see no "não pôde ser recuperada" (from "Uma gravação interrompida não pôde ser recuperada." (capture.cutoff_lost pt-BR.json:689)) (part 44a).

Result: not confirmed

#### 38. Back during a take (part 42b; the APK, then Chrome; gesture navigation)

1. Open "Gravar" (capture.open pt-BR.json:633). You should see the live picture.
2. Tap "Gravar" (capture.record pt-BR.json:645). You should see the take record and the time count.
3. After about 10 s, swipe Back from the screen edge. You should see "Parar a gravação?" (capture.stop_ask.title pt-BR.json:690) with "Continuar gravando" (capture.stop_ask.keep pt-BR.json:691) and "Parar" (capture.stop_ask.stop pt-BR.json:692), the time still counting behind it, and the camera still open.
4. Tap "Continuar gravando" (capture.stop_ask.keep pt-BR.json:691). You should see the ask close and the time still count.
5. Swipe Back twice. You should see the ask open, then close, and the take record on.
6. Swipe Back, then tap outside the ask. You should see it close and the take record on.
7. Swipe Back and tap "Parar" (capture.stop_ask.stop pt-BR.json:692). You should see the take stop, the camera stay open, and a new card "Gravação {n}" (capture.take.title pt-BR.json:673).
8. With no take running, press Back. You should see Back close the Capture screen as before.

Result: not confirmed

#### 39. Many held takes open fast (part 43a; Drive off)

1. Record four takes of about 5 minutes each with "Gravar" (capture.record pt-BR.json:645) and "Parar" (capture.stop pt-BR.json:646), and keep them all (about 1.2 GB). You should see four take cards "Gravação {n}" (capture.take.title pt-BR.json:673).
2. Swipe Juntu away and open it again. You should see the editor open as fast as with no takes held, with no reload and no blank screen.
3. Open "Gravar" (capture.open pt-BR.json:633). You should see the four cards "Gravação {n}" (capture.take.title pt-BR.json:673) and the line "{used} de {cap} usados, cerca de {left} até este aparelho ficar cheio" (capture.cap_device pt-BR.json:666) right away.
4. Tap "Gravar" (capture.record pt-BR.json:645) and speak at once. You should see the clock start within about a second, and the first words said are in the take.
5. Tap "Parar" (capture.stop pt-BR.json:646). You should see the new card at once.
6. Export a Short, tap "Enviar para o YouTube" (upload.action pt-BR.json:547), start it and swipe Juntu away before the progress bar moves. You should see Juntu gone from Recents.
7. Open Juntu again. You should see nothing new on screen, and Juntu's storage figure (Configurações > Apps > Juntu > Armazenamento, wording not confirmed) back to what it was before that export.

Result: not confirmed

#### 40. A recovered take goes on to Drive by the switches it was recorded with (parts 43b, 43c)

Setup: the APK, Google Drive connected, in the editor's Google Drive sheet "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) off, on Wi-Fi.

Part (1):

1. Open "Gravar" (capture.open pt-BR.json:633). You should see the live picture and the pill at the top.
2. Tap the pill. You should see "Onde ficam as gravações" (capture.dest.title pt-BR.json:639) with "Google Drive" (capture.dest.drive_switch pt-BR.json:640) and "No Juntu" (capture.dest.device_switch pt-BR.json:641).
3. Set "Google Drive" (capture.dest.drive_switch pt-BR.json:640) on and "No Juntu" (capture.dest.device_switch pt-BR.json:641) off. You should see those two switches so.
4. Tap "Pronto" (capture.done pt-BR.json:642). You should see the sheet close and the top read "Salvar em: Google Drive" (capture.dest.drive pt-BR.json:636).
5. Tap "Gravar" (capture.record pt-BR.json:645) and record about 20 seconds. You should see the time count up to about 0:20.
6. Swipe Juntu away while it records. You should see Juntu gone from Recents.
7. Open Juntu. You should see "Uma gravação interrompida foi recuperada até o último segundo salvo." (capture.cutoff_kept pt-BR.json:688).
8. Tap "Fechar" (app.close pt-BR.json:20) and open "Gravar" (capture.open pt-BR.json:633). You should see the card "Gravação {n}" (capture.take.title pt-BR.json:673) with "No Juntu, {size}" (capture.take.held pt-BR.json:672), "Aguardando envio" (capture.up.tap pt-BR.json:747) and "Enviar agora" (capture.up.now pt-BR.json:750).
9. Open "Onde ficam as gravações" (capture.dest.title pt-BR.json:639), turn "No Juntu" (capture.dest.device_switch pt-BR.json:641) on and "Google Drive" (capture.dest.drive_switch pt-BR.json:640) off, and tap "Pronto" (capture.done pt-BR.json:642). You should see the card still read "Aguardando envio" (capture.up.tap pt-BR.json:747).
10. Tap "Enviar agora" (capture.up.now pt-BR.json:750). You should see Google's sign-in for a moment at most, then "Enviando {percent}%" (capture.up.sending pt-BR.json:742) and "No Drive" (capture.up.in_drive pt-BR.json:744), and the video in Drive's Juntu/Captures.
11. Swipe Juntu away and open "Gravar" (capture.open pt-BR.json:633) again. You should see no second copy in Drive.

Part (2):

12. With "No Juntu" (capture.dest.device_switch pt-BR.json:641) on and "Google Drive" (capture.dest.drive_switch pt-BR.json:640) off, record and swipe Juntu away while it records. You should see Juntu gone from Recents.
13. Open Juntu, tap "Fechar" (app.close pt-BR.json:20) and open "Gravar" (capture.open pt-BR.json:633). You should see only "No Juntu, {size}" (capture.take.held pt-BR.json:672) on the new card, no "Aguardando envio" (capture.up.tap pt-BR.json:747) and no "Enviar agora" (capture.up.now pt-BR.json:750).
14. Turn "Google Drive" (capture.dest.drive_switch pt-BR.json:640) on, tap "Pronto" (capture.done pt-BR.json:642) and "Fechar" (capture.close pt-BR.json:635), swipe Juntu away and open "Gravar" (capture.open pt-BR.json:633). You should still see only "No Juntu, {size}" (capture.take.held pt-BR.json:672) on that card, and nothing new in Drive.

Part (3):

15. With "Google Drive" (capture.dest.drive_switch pt-BR.json:640) on and "No Juntu" (capture.dest.device_switch pt-BR.json:641) off, start a take. You should see it record.
16. While it records, switch to "No Juntu" (capture.dest.device_switch pt-BR.json:641) on and "Google Drive" (capture.dest.drive_switch pt-BR.json:640) off, record 15 seconds more, and swipe Juntu away. You should see Juntu gone from Recents.
17. Open Juntu, close the message and open "Gravar" (capture.open pt-BR.json:633). You should see that take's card show "No Juntu, {size}" (capture.take.held pt-BR.json:672) and no upload line.

Part (4):

18. Turn "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) on, use mobile data only, and repeat steps 1 to 5 of part (1). You should see, when the take stops, "Enviar este vídeo ao Google Drive agora? Ele tem {size}, cerca de 60 MB por minuto. Sua resposta vale para esta visita." (capture.up.ask pt-BR.json:752).
19. Tap "Esperar o Wi-Fi" (capture.up.wait pt-BR.json:751). You should see the card read "Aguardando Wi-Fi" (capture.up.wifi pt-BR.json:745) with "Enviar agora" (capture.up.now pt-BR.json:750).
20. Tap "Enviar agora" (capture.up.now pt-BR.json:750). You should see it go to "No Drive" (capture.up.in_drive pt-BR.json:744).

Result: not confirmed

#### 41. One take at a time (part 44a)

1. Open "Gravar" (capture.open pt-BR.json:633) with the timer off, and double-tap the round "Gravar" (capture.record pt-BR.json:645) quickly. You should see one take start.
2. Record about 10 seconds and tap "Parar" (capture.stop pt-BR.json:646) once. You should see one new card "Gravação {n}" (capture.take.title pt-BR.json:673).
3. Wait 30 seconds, tap "Fechar" (capture.close pt-BR.json:635), swipe Juntu away and open it again. You should see no "Uma gravação interrompida foi recuperada até o último segundo salvo." (capture.cutoff_kept pt-BR.json:688).
4. Open "Gravar" (capture.open pt-BR.json:633). You should see only that one new card, and nothing more goes to Drive than that take.
5. Tap "Temporizador: {value}" (capture.timer pt-BR.json:654) until it reads 3 s, tap "Gravar" (capture.record pt-BR.json:645), and tap again just as the 3-2-1 ends. You should see the take record with no new 3-2-1, the next tap is "Parar" (capture.stop pt-BR.json:646), and one card.

Result: not confirmed

#### 42. Long take: save and add (part 44b; Drive off)

1. Open "Gravar" (capture.open pt-BR.json:633), record a take of about 10 minutes (about 600 MB) and stop it. You should see a new card "Gravação {n}" (capture.take.title pt-BR.json:673) with "No Juntu, {size}" (capture.take.held pt-BR.json:672).
2. On that card tap "Salvar no celular" (export.save_to_phone pt-BR.json:174). You should see "Preparando" (capture.preparing pt-BR.json:715) for a while, then "Salvou? Remover a cópia do Juntu" (capture.saved_ask pt-BR.json:718), with no reload, no blank screen and Juntu not closing; the video is in Galeria, Movies/Juntu, and plays to the end.
3. Tap "Manter" (capture.keep pt-BR.json:682). You should see "Salvo neste aparelho" (capture.saved pt-BR.json:719).
4. Tap "Adicionar ao Projeto" (capture.add_project pt-BR.json:710). You should see "Adicionando" (capture.adding pt-BR.json:711), then "Adicionado ao Projeto." (capture.added pt-BR.json:712), again with no reload.
5. Close the camera. You should see the take as a clip on the timeline.
6. Optional, with `chrome://inspect` (check 26) open on Memory during steps 2 and 4: look at the heap. You should see the page's JavaScript heap stay far under the take's size during both.

Result: not confirmed

#### 43. Back during a voice-over (parts 44c, 45a; the APK, then Chrome; gesture navigation)

1. Open a Project with a clip, close any sheet, put the playhead at the start and tap the red microphone "Gravar" (voice.record pt-BR.json:602). You should see the 3-2-1 start ("Gravando em {seconds}" (voice.countdown pt-BR.json:587)).
2. During "Gravando em {seconds}" (voice.countdown pt-BR.json:587) swipe Back. You should see the 3-2-1 go away, no "Gravando…" (voice.recording pt-BR.json:603), and Juntu still in the editor.
3. Tap the microphone again and wait for "Gravando…" (voice.recording pt-BR.json:603). You should see the Short play while it records.
4. Swipe Back. You should see "Parar a gravação?" (capture.stop_ask.title pt-BR.json:690) with "Continuar gravando" (capture.stop_ask.keep pt-BR.json:691) and "Parar" (capture.stop_ask.stop pt-BR.json:692), each on one line, the Short still playing and "Gravando…" (voice.recording pt-BR.json:603) still on the Stage behind it.
5. Tap "Continuar gravando" (capture.stop_ask.keep pt-BR.json:691). You should see the ask close and the recording go on.
6. Swipe Back twice. You should see the ask open, then close, and it records on.
7. Swipe Back, then tap outside the ask. You should see it close and it records on.
8. Swipe Back and tap "Parar" (capture.stop_ask.stop pt-BR.json:692). You should see the recording stop, a new Voice Clip on the voice lane with its panel open, and "Ficou ótimo!" (voice.done pt-BR.json:589).
9. Swipe Back. You should see the Voice panel close and Juntu stay.

Result: not confirmed

#### 44. Sizes in Gravar (part 45b; APK or Chrome)

1. With Google Drive on, open "Gravar" (capture.open pt-BR.json:633) and record about one minute. You should see a new take card when you stop.
2. Look under the shutter. You should see "{used} de {cap} usados, cerca de {left} restantes" (capture.cap pt-BR.json:665), with a comma once {used} is over 1 GB (for example 1,2 GB de 2 GB usados), never 1.2 GB.
3. Look at the take's card. You should see "No Juntu, {size}" (capture.take.held pt-BR.json:672), for example No Juntu, 57 MB.
4. On mobile data, record again and look at the question after the take stops. You should see "Enviar este vídeo ao Google Drive agora? Ele tem {size}, cerca de 60 MB por minuto. Sua resposta vale para esta visita." (capture.up.ask pt-BR.json:752) with the same {size} as the card.
5. Tap "Esperar o Wi-Fi" (capture.up.wait pt-BR.json:751), close the camera and open the Drive sheet. You should see the line "{count, plural, one {# vídeo está esperando} other {# vídeos estão esperando}} ({size}). Eles sincronizam no Wi-Fi, ou toque em Sincronizar agora." (sync.line.videos_waiting pt-BR.json:771) (# is the number) with that same {size}.

Result: not confirmed

#### 45. One gallery save at a time (part 45c)

1. Export a Short of 2 to 3 minutes ("Exportar" (export.action pt-BR.json:168)). You should see "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170).
2. Tap "Salvar no celular" (export.save_to_phone pt-BR.json:174), at once tap it again, and tap the folder icon ("Salvar em Arquivos ou Fotos" (export.folder pt-BR.json:171)). You should see the button turn grey and the folder icon dim while it saves, the taps do nothing, then "Salvo na sua galeria (Movies/Juntu)." (app.saved_gallery pt-BR.json:60) and both look as before; the Juntu album in Galeria has one new copy, with no (1) added to its name.
3. Tap "Salvar no celular" (export.save_to_phone pt-BR.json:174) once more. You should see a second copy saved (a save after the first has ended is allowed).
4. Open "Gravar" (capture.open pt-BR.json:633) and record a take ("Gravar" (capture.record pt-BR.json:645), "Parar" (capture.stop pt-BR.json:646)). You should see its new card.
5. Double-tap the card's "Salvar no celular" (export.save_to_phone pt-BR.json:174) quickly. You should see "Preparando" (capture.preparing pt-BR.json:715), then "Salvou? Remover a cópia do Juntu" (capture.saved_ask pt-BR.json:718), and one new copy of the take in Galeria.

Result: not confirmed

#### 46. One add at a time (part 45d)

1. Open a Project, then "Gravar" (capture.open pt-BR.json:633), and record a take ("Gravar" (capture.record pt-BR.json:645), "Parar" (capture.stop pt-BR.json:646)). You should see the new take card with "Adicionar ao Projeto" (capture.add_project pt-BR.json:710).
2. On its card double-tap "Adicionar ao Projeto" (capture.add_project pt-BR.json:710) as fast as you can. You should see "Adicionando" (capture.adding pt-BR.json:711) for a moment, then "Adicionado ao Projeto." (capture.added pt-BR.json:712), the card's mark "Adicionado ao Projeto" (capture.take.added pt-BR.json:677), and the button back on "Adicionar ao Projeto" (capture.add_project pt-BR.json:710) (not stuck on "Adicionando" (capture.adding pt-BR.json:711)).
3. Close the camera. You should see the take once on the timeline and once in the Project's media, not twice.
4. Open the camera again and tap that card's "Adicionar ao Projeto" (capture.add_project pt-BR.json:710) once more. You should see it added again (a new add after the first has ended is allowed).

Result: not confirmed

#### 47. The screen stays awake (D403.10; the APK, then Chrome)

1. Open "Gravar" (capture.open pt-BR.json:633). You should see "Mantenha o Juntu aberto durante a gravação." (capture.keep_open pt-BR.json:667).
2. Set "Duração: {value}" (capture.limit pt-BR.json:655) to "Sem limite" (capture.no_limit pt-BR.json:657). You should see the chip read Duração: Sem limite.
3. Tap "Gravar" (capture.record pt-BR.json:645), put the phone down and do not touch it for 2 minutes. You should see the screen stay on and the time keep counting.
4. Tap "Parar" (capture.stop pt-BR.json:646). You should see a new card that plays the whole 2 minutes.
5. Only if the screen went dark: write down after how long, then turn the screen on again. You should see that the take has stopped ("Parou quando a tela desligou. A gravação ficou no Juntu." (capture.stopped_hidden pt-BR.json:684) may not show, accepted low 2).

Result: not confirmed

#### 48. The de pill at 360 (review 24 L1, accepted low extending 40; device check, not changed)

1. Switch the app to German: "Idioma" (settings.language pt-BR.json:477) > "Deutsch" (settings.language.de pt-BR.json:480). You should see the menu close and the screen in German (the top bar's "Exportieren" (export.action de.json:168)).
2. Open "Aufnehmen" (capture.open de.json:633), set "Länge: {value}" (capture.limit de.json:655) to 3 min, record, and tap "Pause" (capture.pause de.json:649). You should see the state "Pausiert" (capture.paused de.json:651) with the time beside it (for example 0:12 / 3:00).
3. Look at the top pill "Aufnahmen bleiben in Juntu" (capture.dest.device de.json:637) (with both switches on: "Speicherort: Google Drive, auch in Juntu" (capture.dest.both de.json:638)) and write down what you see. You should see it stay clear of the Close circle ("Schließen" (capture.close de.json:635)) and readable; it may wrap to 5 or 6 lines.
4. Stop the take, close the camera, and switch back with "Sprache" (settings.language de.json:477) > "Português" (settings.language.pt-BR de.json:481). You should see the menu close and the screen in Portuguese again (the top bar's "Exportar" (export.action pt-BR.json:168)).

Result: not confirmed

#### 49. Where Juntu's data can go (D404.18; this APK turns backup off)

This APK has `android:allowBackup="false"` in `AndroidManifest.xml`. All screens below are Google's or MIUI's, not Juntu's text.

1. Open Configurações > Google > Backup > dados de apps (Google's backup; wording not confirmed). You should see Google's list of backed-up app data, without Juntu (not confirmed).
2. Open Configurações > Configurações adicionais > Backup e restauração (MIUI's own backup; wording not confirmed). You should see MIUI's backup screen with its list of apps, without Juntu (not confirmed).
3. Open MIUI's phone-to-phone transfer (Mi Mover, or Transferência; wording not confirmed) and start a transfer to another phone as far as the list of apps and data, without sending. You should see the list of apps and data to send; Juntu missing from it means the transfer honors `allowBackup="false"` (not confirmed until this step is done).
4. Write down what each list showed. You should see Juntu's data in none of them.

Result, Google backup: not confirmed
Result, MIUI backup: not confirmed
Result, MIUI phone-to-phone transfer honors allowBackup="false": not confirmed

#### 50. A toast and the language switch (part 45e; FL1 part 15 M1, no app change)

1. Tap "Mais" (app.more pt-BR.json:22). You should see the menu open with "Copiar informações para o suporte" (app.system.copy pt-BR.json:23).
2. Tap "Copiar informações para o suporte" (app.system.copy pt-BR.json:23). You should see "Copiado." (app.copied pt-BR.json:21) at the bottom.
3. While "Copiado." (app.copied pt-BR.json:21) shows at the bottom, tap "Mais" (app.more pt-BR.json:22) again. You should see the toast gone as the menu opens.
4. Tap "Idioma" (settings.language pt-BR.json:477) > "Deutsch" (settings.language.de pt-BR.json:480). You should see the menu close and the screen in German (the top bar's "Exportieren" (export.action de.json:168)).
5. Switch back: "Mehr" (app.more de.json:22) > "Sprache" (settings.language de.json:477) > "Português" (settings.language.pt-BR de.json:481). You should see the menu close and the screen in Portuguese again (the top bar's "Exportar" (export.action pt-BR.json:168)).

Result: not confirmed

#### 51. Preview stills after a scrub across two Layouts (D404.33; known item (b))

1. Open a Project whose timeline has two "Layout" (editor.tool.layout pt-BR.json:138) parts one after the other, each with at least two Cells holding videos. You should see the two Layout parts one after the other on the timeline.
2. Put the Playhead in the second Layout. You should see the second Layout's Cells in the preview.
3. Drag the timeline so the Playhead moves back across the join into the first Layout, and stop a few seconds before the join. You should see the preview stay paused ("Reproduzir" (app.play pt-BR.json:54) shows on the play button), and each Cell of the first Layout show the frame at the Playhead within about 4 seconds.
4. If a Cell keeps an older frame for longer than about 4 seconds, or never changes until you move the Playhead again, write down how long it took, or "never". That is the known item (b) from the build lane (a Layout that hides releases the shared helper video while the other Layout's still is still loading). You should see no such delay if step 3 passed.

Result: not confirmed

### Rows built before JO1, never on the Redmi (from `docs/handoff/fl1-notes.md`)

The first time a tool's panel opens on this APK, a one-time tip may show above it with "OK" (tip.ok pt-BR.json:820) (J-PR-3). Tap "OK" (tip.ok pt-BR.json:820) and go on.

#### J-ED-4. Speed per clip (FL1 part 2)

1. Add a video of about 8 s and tap its clip on the timeline. You should see the clip selected and its tool row.
2. Tap "Velocidade" (editor.tool.speed pt-BR.json:142). You should see the panel "Velocidade do clipe" (speed.title pt-BR.json:509) with "Mais rápido ou mais lento. O som mantém o tom." (speed.hint pt-BR.json:505), the steps `0,25x` `0,5x` `0,75x` `1x` `1,25x` `1,5x` `2x` `3x` `4x` (`1x` lit), "Duração na linha do tempo: {len}" (speed.length pt-BR.json:506) reading 0:08,0, and "Redefinir" (speed.reset_short pt-BR.json:508) greyed.
3. Tap `2x`. You should see the clip on the timeline halve and show `2x`, and the line read Duração na linha do tempo: 0:04,0.
4. Tap Play ("Reproduzir" (app.play pt-BR.json:54)). You should see the preview play twice as fast, with voices at their normal pitch.
5. Tap "Desfazer" (editor.tool.undo pt-BR.json:147) once. You should see only the speed taken back (`1x`, 0:08,0).
6. Tap `2x` again. You should see 0:04,0 again.
7. Export the Short ("Exportar" (export.action pt-BR.json:168)) and play the saved video. You should see a Short half as long that matches the preview.
8. Tap a photo clip on the timeline. You should see no "Velocidade" (editor.tool.speed pt-BR.json:142) in its tool row.

Result: not confirmed

#### J-ED-6. Reframe (FL1 part 1)

1. Add a landscape video and tap its clip. You should see the clip selected and its tool row.
2. Tap "Reenquadrar" (editor.tool.reframe pt-BR.json:141). You should see the panel "Reenquadrar em 9:16" (reframe.title pt-BR.json:472) with "Horizontal" (reframe.x pt-BR.json:473), "Vertical" (reframe.y pt-BR.json:474) (greyed), "Zoom" (reframe.zoom pt-BR.json:475) at 1,0x, "Encaixar" (reframe.fit_short pt-BR.json:468) and "Redefinir" (reframe.reset_short pt-BR.json:471).
3. Drag the picture on the preview to the right. You should see the preview follow your finger and stop at the picture's edge.
4. Set "Zoom" (reframe.zoom pt-BR.json:475) to 2,0x. You should see the picture larger and "Vertical" (reframe.y pt-BR.json:474) turn on.
5. Turn on "Encaixar" (reframe.fit_short pt-BR.json:468). You should see the whole landscape picture, with black bars above and below.
6. Tap "Desfazer" (editor.tool.undo pt-BR.json:147) once. You should see only the last change taken back (the zoomed picture again, no bars).
7. Export and play the saved video. You should see exactly the preview's window in the exported Short.

Result: not confirmed

#### J-ED-8. Full-screen preview (FL1 part 4)

1. Open a Short with a video, a subtitle and music, and tap "Tela cheia" (fullscreen.open_short pt-BR.json:215) on the top-right corner of the preview. You should see the video alone on black, as large as the screen allows, with the subtitle as in the editor.
2. Tap the round Play button. You should see the time (for example 0:00 / 0:12) count up and hear the music.
3. Wait 3 s without touching. You should see the controls fade after about 2 s.
4. Tap the picture. You should see it pause and the controls come back.
5. Drag the bar's knob to the middle. You should see the picture move to that point.
6. Tap the X (TalkBack: "Sair da tela cheia" (fullscreen.close pt-BR.json:213)). You should see the editor, with the line on the timeline where you left off.
7. Tap "Tela cheia" (fullscreen.open_short pt-BR.json:215) again, then press the phone's Back. You should see the full screen close and Juntu stay open.
8. Tap "Tela cheia" (fullscreen.open_short pt-BR.json:215) once more and turn the phone sideways. You should see the picture fill the height, with black at the sides.

Result: not confirmed

#### J-SU-3. Subtitle alignment (FL1 part 3)

1. Add a video and tap "Legenda" (editor.tool.subtitle pt-BR.json:145). You should see the Subtitle panel with its text field.
2. Type `Juntou tudo hoje no parque com a turma` and tap outside the field. You should see the subtitle on the video, on two lines.
3. Look next to "MAIÚSCULAS" (subtitle.caps pt-BR.json:516). You should see three icon buttons that TalkBack reads as "Alinhar à esquerda" (subtitle.align_left pt-BR.json:512), "Centralizar" (subtitle.align_center pt-BR.json:511) and "Alinhar à direita" (subtitle.align_right pt-BR.json:513), with the centre one lit.
4. Tap "Fundo" (subtitle.box pt-BR.json:514). You should see a background box around the text.
5. Tap the right-hand icon. You should see the lines line up on the right, inside a box that keeps hugging the text and stays where it was on the video.
6. Tap "Desfazer" (editor.tool.undo pt-BR.json:147) once. You should see the lines centred again.
7. Tap the left-hand icon. You should see the lines line up on the left.
8. Drag the subtitle up a little. You should see it move, box and all.
9. Pick the entry "Deslizar" (subtitle.entry_slide pt-BR.json:528). You should see the subtitle slide in on the preview.
10. Export and play the saved video. You should see the lines exactly as in the preview.

Result: not confirmed

#### J-IG-6. Remove from the Library (FL1 part 6)

Use a test photo: removing a photo no Project uses deletes Juntu's copy of it.

1. Open "Meu Short" (project.default_name pt-BR.json:464) (or any Project) with one video and tap the clip. You should see its tool row.
2. Tap "Layout" (editor.tool.layout pt-BR.json:138). You should see "Estúdio de layout" (layout.studio pt-BR.json:343).
3. In the studio's tray, tap "+" (TalkBack: "Adicionar" (app.add pt-BR.json:11)) and pick a photo. You should see the photo in the tray.
4. Close the studio and, if asked "Manter este layout?" (layout.keep_q pt-BR.json:322), tap "Descartar" (layout.discard pt-BR.json:290). You should see the editor with the clip as before (the photo is now in the Library, used by no Project).
5. Tap "Adicionar" (app.add pt-BR.json:11), then the "Biblioteca" (app.library pt-BR.json:45) tab. You should see every card with a small round trash button at its top-right.
6. Tap a card (not its trash). You should see it marked with a number.
7. Tap it again. You should see the number go.
8. Tap the photo's trash. You should see the box "Remover da Biblioteca?" (gallery.remove_title pt-BR.json:251) with the photo, "Foto" (gallery.card_photo pt-BR.json:223), "O arquivo será apagado deste aparelho." (gallery.remove_gone pt-BR.json:248), "Cancelar" (app.cancel pt-BR.json:12) and "Remover" (gallery.remove_confirm pt-BR.json:246).
9. Tap "Remover" (gallery.remove_confirm pt-BR.json:246). You should see the photo's card disappear at once.
10. With TalkBack on, touch the video's trash. You should hear "Remover da Biblioteca: {item}" (gallery.remove_item pt-BR.json:249), with {item} as "Vídeo, {duration}" (gallery.card_video pt-BR.json:225) (for example Vídeo, 0:08,0).
11. Tap the video's trash. You should see the box with "Vídeo, {duration}" (gallery.card_video pt-BR.json:225), "Usado em: {names}" (gallery.remove_used_in pt-BR.json:252) naming the Project, and "Continua nesses projetos, e o arquivo fica neste aparelho enquanto algum projeto ainda o usar." (gallery.remove_kept pt-BR.json:250).
12. Tap "Remover" (gallery.remove_confirm pt-BR.json:246). You should see the video's card leave the Library (if these were its last cards: "Os vídeos, fotos e músicas que você adicionar aparecem aqui." (app.library_empty pt-BR.json:46)).
13. Close the Gallery, swipe Juntu away and open it again. You should see the clip still on the timeline, and the photo not back in the Library.
14. Tap Play ("Reproduzir" (app.play pt-BR.json:54)). You should see the clip still play.

Result: not confirmed

#### J-MU-7. The Incompetech music picker (FL1 part 7a)

1. Tap "Música" (editor.tool.music pt-BR.json:139) in the tool row. You should see the sheet "Adicionar música" (music.add_title pt-BR.json:389) with "Biblioteca de músicas" (music.from_library pt-BR.json:421), "MP3 dos Arquivos" (music.from_files pt-BR.json:419) and "Efeitos sonoros" (sfx.title pt-BR.json:500).
2. Tap "Biblioteca de músicas" (music.from_library pt-BR.json:421). You should see the list with "{count, plural, one {# música} other {{shown} músicas}}" (music.count pt-BR.json:394) (# is the number) reading 1.443 músicas.
3. Type `funky` in the search field ("Buscar título, clima ou gênero" (music.search pt-BR.json:459)). You should see the list narrow to the funky tracks.
4. Tap the round Play button of `Funky Boxstep`. You should see it turn to Pause and the time count up, and hear the music.
5. Drag its bar to the middle. You should hear the music jump to about 2:38.
6. Tap Play on another track. You should hear the first one stop and the other play.
7. Tap the name `Funky Boxstep`. You should see, under the list, `Funky Boxstep` with "Adicionar ao Projeto" (music.save pt-BR.json:456).
8. Tap "Adicionar ao Projeto" (music.save pt-BR.json:456). You should see a filling bar with % and "Cancelar" (app.cancel pt-BR.json:12).
9. Tap "Cancelar" (app.cancel pt-BR.json:12). You should see the bar stop and "Adicionar ao Projeto" (music.save pt-BR.json:456) back.
10. Tap "Adicionar ao Projeto" (music.save pt-BR.json:456) again and wait. You should see the sheet close, the toast ""{title}" adicionada. O crédito foi salvo junto." (music.added pt-BR.json:390) with `Funky Boxstep`, and a music track on the timeline.
11. Play the Short. You should hear the track.

Result: not confirmed

#### J-MU-8. Kenney sound effects (FL1 parts 8 and 13; names in Portuguese since J-MU-9)

1. Turn airplane mode on (the APK holds the effects itself). You should see the airplane icon in the status bar.
2. Open a Short with a video and drag the timeline to 0:02. You should see the line at 0:02.
3. Tap "Música" (editor.tool.music pt-BR.json:139), then "Efeitos sonoros" (sfx.title pt-BR.json:500). You should see "{count, plural, one {# efeito} other {{shown} efeitos}}" (sfx.count pt-BR.json:491) (# is the number) reading 315 efeitos, "Entra em {time} na linha do tempo." (sfx.at pt-BR.json:490) reading Entra em 0:02,0 na linha do tempo., and each row ending `CC0, Kenney (kenney.nl)`.
4. Type `sino` in the search field. You should see the rows `Impacto de sino forte 000` to `Impacto de sino forte 004`.
5. Tap Play on `Impacto de sino forte 001`. You should hear the bell with no network, and see the time count up.
6. Drag its bar to the end. You should hear it jump near its end.
7. Tap Play on `Impacto de sino forte 000`. You should hear the first stop and the second play.
8. Tap "Adicionar" (sfx.add pt-BR.json:486) on `Impacto de sino forte 001`. You should see the sheet close, the toast ""{name}" adicionado em {time}." (sfx.added pt-BR.json:488) reading "Impacto de sino forte 001" adicionado em 0:02,0., and an outlined item with its name on the green music lane at 0:02.
9. Open "Efeitos sonoros" (sfx.title pt-BR.json:500) again, type `zap` and tap "Adicionar" (sfx.add pt-BR.json:486) on `Choque 2`. You should see it sit on top of the bell, and no "CC" badge on either.
10. Play the Short from 0:00. You should hear the bell and the zap together at 2 s, and nothing else from them.
11. Export and play the saved video. You should hear the same, at 2 s.
12. Turn airplane mode off. You should see the network back.

Result: not confirmed

#### J-LM-10. Dark by default, and the theme switch (FB8, FB9)

1. Set the phone itself to light mode (Configurações > Tela > Modo claro; wording not confirmed). You should see Android's own screens light.
2. Swipe Juntu away and open it. You should see the "J" launch screen and the editor dark (if you ever chose light in Juntu, it opens light: tap the moon first, step 5).
3. Look at the top bar beside "Mais" (app.more pt-BR.json:22). You should see a round sun button that TalkBack reads as "Mudar para o modo claro" (theme.to_light pt-BR.json:501).
4. Tap the sun. You should see Juntu turn light in a short fade, and the button show a moon that TalkBack reads as "Mudar para o modo escuro" (theme.to_dark pt-BR.json:503).
5. Swipe Juntu away and open it again. You should see Juntu still light.
6. Tap the moon. You should see Juntu dark again.
7. Tap "Mais" (app.more pt-BR.json:22). You should see the row "Mudar para o modo claro" (theme.to_light pt-BR.json:501) with a sun.
8. Tap that row. You should see the menu close and Juntu light.
9. Tap "Mais" (app.more pt-BR.json:22), then "Mudar para o modo escuro" (theme.to_dark pt-BR.json:503). You should see Juntu dark again.

Result: not confirmed

### JO1 rows

#### J-IG-2, J-IG-3, J-IG-7, J-IG-1. The Gallery's own grid of the phone's media (`docs/handoff/jo1-w1-notes.md`, with the F1, F1b and F1c steps)

The Java behind this grid has never run on a device: this is its first run. Steps 4 to 8 and 33 to 37 need Android 14 or later (the "selected photos only" choice); on Android 13, Android offers only allow or deny: allow, and skip those steps. Android's own words (dialogs, Configurações) depend on the Android version.

1. Before you start, open Configurações > Apps > Juntu > Permissões (wording not confirmed) and set Fotos e vídeos and Música e áudio to not allowed (Android's words; wording not confirmed). You should see both shown as not allowed, so the Gallery starts from its first state.
2. Open Juntu and tap "Adicionar" (app.add pt-BR.json:11). You should see the Gallery with two tabs under its buttons, "Neste celular" (gallery.phone pt-BR.json:243) lit and "Biblioteca" (app.library pt-BR.json:45), and under the chips the card "Deixe o Juntu ver suas fotos e vídeos" (gallery.permission.title pt-BR.json:240) with the button "Permitir acesso" (gallery.permission.allow pt-BR.json:232) (no Android dialog yet).
3. Tap "Permitir acesso" (gallery.permission.allow pt-BR.json:232). You should see Android's own permission dialog.
4. Choose Selecionar fotos e vídeos (Android's words), pick 2 videos and tap Permitir. You should see only those 2 in the grid and the line "Você escolheu só algumas fotos e vídeos. Quer escolher mais?" (gallery.permission.limited pt-BR.json:236).
5. Tap "Escolher mais" (gallery.permission.choose_more pt-BR.json:234). You should see Android's selection sheet again.
6. Pick 1 more photo and confirm. You should see 3 items in the grid.
7. Tap "Escolher mais" (gallery.permission.choose_more pt-BR.json:234) again. You should see Android's selection sheet.
8. Choose Permitir tudo (Android's words). You should see your phone's newest videos and photos, and the line gone.
9. Look at a video's card. You should see its picture and a badge with the film icon and its length (for example 0:12).
10. Scroll to the end of the grid and tap "Mostrar mais" (gallery.show_more pt-BR.json:256). You should see more items added below, none twice.
11. Tap "Vídeos" (gallery.videos pt-BR.json:258). You should see only videos.
12. Tap "Álbuns" (gallery.albums pt-BR.json:218). You should see a list of your albums (for example `Camera`, `WhatsApp Video`), each with a number.
13. Press Android Back. You should see the list close and the Gallery still open.
14. Tap "Álbuns" (gallery.albums pt-BR.json:218), then `Camera`. You should see only that album's items and the chip reading `Camera`.
15. Tap "Tudo" (gallery.all pt-BR.json:219). You should see all your videos and photos again and the chip reading "Álbuns" (gallery.albums pt-BR.json:218).
16. Tap "Música" (gallery.music pt-BR.json:231). You should see Android ask for music and audio (the first time).
17. Allow it. You should see your songs with title, artist and length.
18. Tap the Play button on a song. You should hear it and see its bar move.
19. Drag that song's bar to the middle. You should hear it jump there.
20. Tap Play on a second song. You should hear only the second song, with the Pause icon on its row and the Play icon on the first.
21. While the second song's button still spins, tap it again. You should hear nothing until it starts, then the second song (never the first).
22. Tap Play on a third song and at once tap the "Biblioteca" (app.library pt-BR.json:45) tab. You should see the Library.
23. Tap "Neste celular" (gallery.phone pt-BR.json:243). You should see the third song with the Play icon (not playing).
24. Tap Play on that third song. You should hear the third song (not the second).
25. Tap play on one song, then drag the bar of another song without letting go. You should see the playing song's bar keep moving with its own time.
26. Let go of the bar. You should hear the second song play from where you let go.
27. Tap Play on a song and at once press Android Back. You should see the Gallery close and hear nothing, then or a few seconds later.
28. Open the Gallery again, tap "Música" (gallery.music pt-BR.json:231), tap Play on a song and at once tap the X at the top. You should see the Gallery close and hear nothing.
29. Open the Gallery, tap "Música" (gallery.music pt-BR.json:231) and tap Play on a song. You should hear the song.
30. Tap "Gravar" (capture.open pt-BR.json:633). You should see the Capture screen and hear the song stop.
31. Press Android Back, tap Play on the song again, then tap "Escolher arquivos" (app.choose_files pt-BR.json:13). You should see Android's file picker and hear no song.
32. Press Android Back to close the picker, tap Play on the song again, then press the Home button. You should hear the song stop.
33. In Configurações > Apps > Juntu > Permissões > Fotos e vídeos, choose Permitir acesso limitado and pick two photos (Android's words; wording not confirmed). You should see Android keep the two photos.
34. Go back to Juntu and open the Gallery. You should see only those two photos, with the line "Você escolheu só algumas fotos e vídeos. Quer escolher mais?" (gallery.permission.limited pt-BR.json:236).
35. Tap "Álbuns" (gallery.albums pt-BR.json:218). You should see your albums with their numbers.
36. With the list still open, tap "Escolher mais" (gallery.permission.choose_more pt-BR.json:234) and in Android's sheet choose Permitir tudo. You should see the album list again with its numbers (no endless spinner) and all your videos and photos below.
37. In Configurações, set Juntu's Fotos e vídeos to Permitir acesso limitado again with two photos, then in Configurações choose Permitir tudo, then go back to Juntu (the Gallery still open). You should see all your videos and photos and no "Você escolheu só algumas fotos e vídeos. Quer escolher mais?" (gallery.permission.limited pt-BR.json:236) line.
38. Scroll to the end of the grid and tap "Mostrar mais" (gallery.show_more pt-BR.json:256) until it is gone. You should see more items each time, none twice, and the button gone at the end.
39. Tap "Música" (gallery.music pt-BR.json:231) and tap the "+" on a song. You should see the song numbered 1.
40. Tap "Vídeos" (gallery.videos pt-BR.json:258) and tap 2 videos. You should see the videos numbered 2 and 3, and "Adicionar # clipes" (gallery.add pt-BR.json:217) (# is the number) reading Adicionar 3 clipes at the bottom.
41. Tap "Adicionar # clipes" (gallery.add pt-BR.json:217) (# is the number). You should see "Copiando {n} de {total}" (gallery.copying pt-BR.json:226) (Copiando 1 de 3, then 2, 3), then the Gallery close with 2 clips on the timeline and the song on the music lane.
42. Tap "Adicionar" (app.add pt-BR.json:11), then the "Biblioteca" (app.library pt-BR.json:45) tab. You should see the Library with the 3 new items first.
43. In Chrome on the Redmi (the web build), tap "Adicionar" (app.add pt-BR.json:11), then "Escolher arquivos" (app.choose_files pt-BR.json:13). You should see music files offered too.
44. Pick an .mp3. You should see it on the music lane.

Result: not confirmed

#### J-IG-10. Photo length and movement (`docs/handoff/jo1-w2-notes.md` part 1, with F2, F1c and F4b)

1. Tap "Adicionar" (app.add pt-BR.json:11). You should see the Gallery.
2. Pick one photo from the phone ("Fotos" (gallery.photos pt-BR.json:244), one photo, "Adicionar # clipe" (gallery.add pt-BR.json:217) (# is the number)). You should see one clip "Foto {n}" (app.photo_n pt-BR.json:53) (Foto 1, 0:03,0) on the timeline.
3. Tap that clip. You should see, in the tool row, "Foto" (editor.tool.photo pt-BR.json:808) (a picture icon) next to "Reenquadrar" (editor.tool.reframe pt-BR.json:141).
4. Tap "Foto" (editor.tool.photo pt-BR.json:808). You should see the panel "Foto" (photo.title pt-BR.json:809) with "Aproximar" (photo.motion_in pt-BR.json:812) highlighted, "Afastar" (photo.motion_out pt-BR.json:813), "Para a esquerda" (photo.motion_left pt-BR.json:814), "Para a direita" (photo.motion_right pt-BR.json:815), "Nenhum" (photo.motion_none pt-BR.json:816), and "Duração" (photo.length pt-BR.json:817) with "{n} s" (photo.seconds pt-BR.json:818) reading 3,0 s; the first time also the tip "Escolha um movimento e ele toca na hora na prévia." (tip.photo pt-BR.json:827) with "OK" (tip.ok pt-BR.json:820).
5. Tap "Para a esquerda" (photo.motion_left pt-BR.json:814). You should see the preview play the photo once, the picture sliding to the left, then stop at the start of the photo.
6. Tap "Desfazer" (editor.tool.undo pt-BR.json:147). You should see "Aproximar" (photo.motion_in pt-BR.json:812) highlighted again.
7. Drag the "Duração" (photo.length pt-BR.json:817) slider to the right end. You should see 10,0 s and the clip on the timeline grow to 0:10,0.
8. Tap "Exportar" (export.action pt-BR.json:168) and wait for the Short. You should see the photo in the Short move the same way as in the preview.
9. Upright, put the Playhead 0.3 s into a photo clip and look at "Dividir" (editor.tool.split pt-BR.json:143). You should see "Dividir" (editor.tool.split pt-BR.json:143) dimmed (it cannot cut there).
10. Put the Playhead in the middle of the photo, tap the photo, tap "Foto" (editor.tool.photo pt-BR.json:808) and tap "Para a esquerda" (photo.motion_left pt-BR.json:814). You should see the photo slide to the left on the preview.
11. Tap the join before that photo, then "Cortina" (editor.transition.wipe pt-BR.json:161). You should see the wipe's edge move across as one straight line, with the photo behind it moving, and the edge not jumping when the wipe ends.
12. Tap a photo clip and open its "Foto" (photo.title pt-BR.json:809) panel. You should see the "Duração" (photo.length pt-BR.json:817) slider end at 10 s.
13. Switch the language to German ("Mais" (app.more pt-BR.json:22), "Idioma" (settings.language pt-BR.json:477), "Deutsch" (settings.language.de pt-BR.json:480)) and tap "Foto" (editor.tool.photo de.json:806) on a photo clip. You should see "Heranzoomen" (photo.motion_in de.json:810) and "Herauszoomen" (photo.motion_out de.json:811) under "Bewegung" (photo.motion de.json:809), whole, not cut.
14. Switch back ("Mehr" (app.more de.json:22), "Sprache" (settings.language de.json:477), "Português" (settings.language.pt-BR de.json:481)). You should see Juntu in Portuguese again.

Result: not confirmed

#### J-PR-3. A sample Project and one-time tips (`docs/handoff/jo1-w2-notes.md` part 2, with F2)

The sample is made only on a device with no Juntu Project, so this uses the web build in a Chrome Incognito tab (empty storage; your Projects in the APK stay untouched). Chrome may show "Navegação privada: seu Short e seus vídeos somem quando você fechar esta aba." (app.private_notice pt-BR.json:56) there.

1. In Chrome on the Redmi, open a new Incognito tab. You should see the Incognito page.
2. Open https://sellspark-ai.github.io/juntu-device-test/app/. You should see the Juntu launch screen.
3. Wait for the launch screen to go. You should see the editor with the Project "Exemplo: Dia de sol" (sample.project.name pt-BR.json:476), three clips "Foto {n}" (app.photo_n pt-BR.json:53) (Foto 1, Foto 2, Foto 3) on the timeline, and the subtitle "Dia de sol" (sample.subtitle pt-BR.json:819) on the preview.
4. Tap "Reproduzir" (app.play pt-BR.json:54) (the round button). You should see the sun picture zoom in, the beach slide to the left, the field zoom out, and hear one short chime at 0:03.
5. Tap the first clip, then "Foto" (editor.tool.photo pt-BR.json:808). You should see one line at the top: "Escolha um movimento e ele toca na hora na prévia." (tip.photo pt-BR.json:827) with "OK" (tip.ok pt-BR.json:820).
6. Tap "OK" (tip.ok pt-BR.json:820). You should see the line go; the "Foto" (photo.title pt-BR.json:809) panel stays.
7. Tap "Foto" (editor.tool.photo pt-BR.json:808) twice (close and open). You should see no tip line.
8. Tap "Mais" (app.more pt-BR.json:22) (the three dots), then "Mostrar dicas de novo" (menu.tips_again pt-BR.json:830). You should see the menu close and "As dicas vão aparecer de novo." (tip.reset_done pt-BR.json:829).
9. Tap "Foto" (editor.tool.photo pt-BR.json:808) twice. You should see the tip line again.
10. Reload the page. You should see the same "Exemplo: Dia de sol" (sample.project.name pt-BR.json:476) Project.
11. Tap "Mais" (app.more pt-BR.json:22), then "Projetos" (projects.title pt-BR.json:785). You should see only that one Project.
12. Close every Incognito tab, open a new Incognito tab and open the Juntu web address again. You should see the launch screen.
13. As soon as the launch screen goes, tap "Adicionar" (app.add pt-BR.json:11). You should see the "Galeria" (gallery.title pt-BR.json:257).
14. Wait 10 seconds, then pick one photo with "Escolher arquivos" (app.choose_files pt-BR.json:13). You should see the Gallery close and the editor with "Meu Short" (project.default_name pt-BR.json:464) and one clip "Foto {n}" (app.photo_n pt-BR.json:53) (Foto 1), not "Exemplo: Dia de sol" (sample.project.name pt-BR.json:476).
15. Tap "Mais" (app.more pt-BR.json:22), then "Projetos" (projects.title pt-BR.json:785). You should see "Exemplo: Dia de sol" (sample.project.name pt-BR.json:476) and "Meu Short" (project.default_name pt-BR.json:464) in the list.
16. Turn the phone sideways, press Back to close the list, and tap "Música" (editor.tool.music pt-BR.json:139). You should see the line "A música abaixa sozinha quando alguém fala." (tip.music pt-BR.json:823) with "OK" (tip.ok pt-BR.json:820) above the "Adicionar música" (music.add_title pt-BR.json:389) panel, and the panel's title and close button uncovered.
17. Tap "OK" (tip.ok pt-BR.json:820), then "Biblioteca de músicas" (music.from_library pt-BR.json:421). You should see the music list from its top, with no tip line.

Result: not confirmed

#### J-MU-9. Effect names in Portuguese and German (`docs/handoff/jo1-w3-notes.md`, with the orchestrator's follow-up and F4 item 8)

1. Upright, open a Short and tap "Música" (editor.tool.music pt-BR.json:139). You should see the sheet "Adicionar música" (music.add_title pt-BR.json:389) with "Efeitos sonoros" (sfx.title pt-BR.json:500) in it.
2. Tap "Efeitos sonoros" (sfx.title pt-BR.json:500). You should see the chips "Todos os pacotes" (sfx.all_packs pt-BR.json:489), `Sons de impacto`, `Sons de interface`, `Áudio de UI`, `Áudio digital`; the heading `Sons de impacto` (with its count); the first rows `Passo no carpete 000`, `Passo no carpete 001`, with the tag `passo` under each; and the search field reading "Buscar (ex.: vidro, clique)" (sfx.search pt-BR.json:499).
3. Type `sino` in the search field. You should see 5 rows, `Impacto de sino forte 000` to `Impacto de sino forte 004`, each whole, ending in its own number.
4. Clear the field and type `confirmacao` (no accents). You should see the rows `Confirmação 001` to `Confirmação 004` under `Sons de interface`.
5. Clear the field and type `glass`. You should see the glass rows, `Impacto de vidro forte 000` and others, and `Vidro 001` to `Vidro 006` (English still works).
6. Tap "Adicionar" (sfx.add pt-BR.json:486) on a row. You should see the toast ""{name}" adicionado em {time}." (sfx.added pt-BR.json:488) with the effect's Portuguese name, and that Portuguese name on the music lane.
7. Switch the language to German ("Mais" (app.more pt-BR.json:22), "Idioma" (settings.language pt-BR.json:477), "Deutsch" (settings.language.de pt-BR.json:480)), then tap "Musik" (editor.tool.music de.json:139) and "Soundeffekte" (sfx.title de.json:500). You should see the effects list in German.
8. Type `oeffnen` in the search field ("Suchen, z. B. Glas oder Klick" (sfx.search de.json:499)). You should see the four `Öffnen` effects.
9. Close the list and switch back ("Mehr" (app.more de.json:22), "Sprache" (settings.language de.json:477), "Português" (settings.language.pt-BR de.json:481)). You should see Juntu in Portuguese again.

Result: not confirmed

#### J-DV-6. Install Juntu from Chrome; the service worker (`docs/handoff/jo1-w4-notes.md` part 1, with F4 and F4b)

Chrome on the Redmi, the web address https://sellspark-ai.github.io/juntu-device-test/app/ (not Incognito), unless the step says the APK.

1. Open the Juntu web address in Chrome. You should see Juntu open as before.
2. Use it for about 30 seconds (tap "Mais" (app.more pt-BR.json:22) and close it). You should see nothing new yet.
3. Tap "Mais" (app.more pt-BR.json:22) (the "..." button at the top). You should see a row "Instalar o Juntu" (install.action pt-BR.json:502) with a phone icon, above "Copiar informações para o suporte" (app.system.copy pt-BR.json:23). (Chrome decides when it offers installing; if the row is not there, use Juntu a little longer and look again.)
4. Tap "Instalar o Juntu" (install.action pt-BR.json:502). You should see the menu close and Chrome's own install box with Juntu's icon (its words are Chrome's).
5. Confirm in Chrome's box. You should see the Juntu icon on the home screen.
6. Open Juntu from that icon and tap "Mais" (app.more pt-BR.json:22). You should see Juntu without Chrome's address bar, and no "Instalar o Juntu" (install.action pt-BR.json:502) row.
7. Turn on airplane mode, close Juntu from the recent apps, then open it from the icon. You should see Juntu open with your Projects.
8. Turn off airplane mode. In a place with a weak signal (one bar, no Wi-Fi), close Juntu and open it from the icon. You should see Juntu open within about 5 seconds, not after a long white screen.
9. Back on a good network, close Juntu and open it from the icon. You should see Juntu open as before.
10. Only if the address is ever down with an error page: open Juntu from the icon. You should see Juntu open from its kept copy, not GitHub's error page.
11. In Chrome, open Juntu from its address once and wait 30 seconds on good Wi-Fi. You should see Juntu open.
12. Turn on airplane mode, close Juntu and open it again. You should see Juntu open.
13. Still offline, tap "Música" (editor.tool.music pt-BR.json:139), then "Efeitos sonoros" (sfx.title pt-BR.json:500), and tap "Adicionar" (sfx.add pt-BR.json:486) on an effect you never added. You should see ""{name}" adicionado em {time}." (sfx.added pt-BR.json:488) and the effect on the timeline (its preview will not play offline).
14. Still offline, type the address with `THIRD-PARTY-NOTICES.txt` at the end. You should see Chrome's own "no internet" page, not Juntu.
15. Turn airplane mode off. You should see the network back.
16. In the APK, tap "Mais" (app.more pt-BR.json:22). You should see no "Instalar o Juntu" (install.action pt-BR.json:502) row.

Result: not confirmed

#### J-LM-7. Haptics and springy motion (`docs/handoff/jo1-w4-notes.md` part 2, with F4; the recording haptics are under the review fixes below)

The APK, then the same in Chrome.

1. Open Juntu and tap "Adicionar" (app.add pt-BR.json:11). You should feel a short light buzz and see the Gallery open.
2. Tap "Escolher arquivos" (app.choose_files pt-BR.json:13) and pick one video. You should feel a double buzz as the clip lands on the timeline, and see the green "Salvo" (editor.saved pt-BR.json:135) check pop.
3. Tap the clip on the timeline. You should feel a very short tick and see the clip settle with a small up-and-down bounce; its two side handles stay where they are (try it on a long clip, 30 s or more, too).
4. Tap "Volume" (editor.tool.volume pt-BR.json:148). You should feel a light buzz and see the panel spring up from the tool row.
5. Close the panel and tap "Excluir" (app.delete pt-BR.json:25). You should feel a firmer buzz and see the clip gone.
6. Tap "Desfazer" (editor.tool.undo pt-BR.json:147). You should feel a light buzz and see the clip come back.
7. Tap "Exportar" (export.action pt-BR.json:168) (and "Exportar" (export.action pt-BR.json:168) again in "Salvar em" (export.dest.title pt-BR.json:175) if it opens) and wait for the end. You should feel a double buzz with "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170).

Result: not confirmed

### The review fixes

#### Review 4 M1 and F4: no vibration while a recording is live (`docs/handoff/jo1-review4-7e8bfcf.md`)

The APK (Chrome on the Redmi buzzes the same way).

1. Open a Project with at least one clip and tap the red "Gravar" (voice.record pt-BR.json:602). You should see the 3-2-1 ("Gravando em {seconds}" (voice.countdown pt-BR.json:587)), then "Gravando…" (voice.recording pt-BR.json:603), and feel no vibration from the countdown until you stop.
2. Speak for a few seconds and tap "Parar" (voice.stop pt-BR.json:613). You should see the take saved, the Voice Clip added and "Ficou ótimo!" (voice.done pt-BR.json:589), and feel one vibration (a double) only after the recording line is gone, not at the tap on "Parar" (voice.stop pt-BR.json:613).
3. Play the Voice Clip. You should hear no click or thump at its start or end.
4. Tap the red "Gravar" (voice.record pt-BR.json:602) and, while it counts 3-2-1, tap it again. You should see the count stop and no Voice Clip appear, and feel no double buzz.
5. Tap "Adicionar" (app.add pt-BR.json:11), then "Gravar" (capture.open pt-BR.json:633). You should see the camera screen.
6. Tap "Gravar" (capture.record pt-BR.json:645). You should see the take record, and feel no buzz when it starts.
7. Tap "Pausar" (capture.pause pt-BR.json:649). You should see "Pausado" (capture.paused pt-BR.json:651), and feel no vibration.
8. Tap "Continuar" (capture.resume pt-BR.json:650). You should see the take record on, and feel no vibration.
9. Tap "Parar" (capture.stop pt-BR.json:646). You should see "Terminando a gravação" (capture.saving pt-BR.json:652), then the take card, and feel one double vibration only after the take is saved.
10. Play that take. You should hear no click or buzz in it.
11. Set "Duração: {value}" (capture.limit pt-BR.json:655) to "{n} s" (capture.seconds pt-BR.json:658) with {n} = 15, then tap "Gravar" (capture.record pt-BR.json:645) and wait. You should see, after 15 seconds, "Parou no limite de duração. A gravação ficou no Juntu." (capture.stopped_limit pt-BR.json:683), and feel a longer warning buzz (long, pause, long) after the stop, not the double buzz.

Result: not confirmed

#### Review 5 L1: a double tap on Record starts one take

1. Close the camera and the Gallery, open a Project with a clip and double-tap the red "Gravar" (voice.record pt-BR.json:602) quickly. You should see one 3-2-1 and then one recording ("Gravando…" (voice.recording pt-BR.json:603)).
2. Tap "Parar" (voice.stop pt-BR.json:613). You should see one new Voice Clip on the voice lane (not two), and feel the double buzz after it is saved.
3. Close the Voice panel and tap "Mais" (app.more pt-BR.json:22). You should feel the phone still vibrate on the tap (a short light buzz).
4. Close the menu. You should see the editor.

Result: not confirmed

#### Review 5 L3: the Gallery's thumbnails

1. Tap "Adicionar" (app.add pt-BR.json:11) and, on "Neste celular" (gallery.phone pt-BR.json:243), scroll quickly down a long way. You should see tiles shimmer while their thumbnails load.
2. While thumbnails are still loading, close the Gallery (the X at the top). You should see the editor.
3. At once open the Gallery again. You should see the grid again.
4. Repeat steps 2 and 3 three times quickly, then wait until every visible tile has loaded. You should see every tile show its picture (or, for an item with no thumbnail, its glyph), and no broken, half-drawn or grey tile.

Result: not confirmed

#### Review 4 L2: items with no date

1. On "Neste celular" (gallery.phone pt-BR.json:243) with "Tudo" (gallery.all pt-BR.json:219), scroll to the end and tap "Mostrar mais" (gallery.show_more pt-BR.json:256) until it is gone. You should see more items each time, none twice.
2. Look at the last items. You should see any items with no date (some apps copy files without one; you may not know which) at the end, last, none missing. If you cannot tell, write "not known".

Result: not confirmed

### J-IG-17. A take added from Capture plays (no freeze)

1. Open a Project with a clip. You should see the editor.
2. Tap "Adicionar" (app.add pt-BR.json:11), then "Gravar" (capture.open pt-BR.json:633). You should see the camera screen.
3. Tap "Gravar" (capture.record pt-BR.json:645) and record about 5 seconds. You should see the time count.
4. Tap "Parar" (capture.stop pt-BR.json:646). You should see a new take card.
5. Tap "Adicionar ao Projeto" (capture.add_project pt-BR.json:710) on that card. You should see "Adicionando" (capture.adding pt-BR.json:711), then "Adicionado ao Projeto." (capture.added pt-BR.json:712).
6. Tap "Fechar" (capture.close pt-BR.json:635), and close the Gallery if it shows. You should see the editor with the take on the timeline.
7. Tap Play ("Reproduzir" (app.play pt-BR.json:54)). You should see the Short play through the take to its end, with the picture and the Playhead moving, and no freeze.

Result: not confirmed

### JO3 rows: the teleprompter (J-IG-18, J-IG-19, J-IG-20) and voice split (J-VO-12)

New in C3 (`DESIGN-NOTE-JO3.md`, approved D426.5, with D426.6, D426.7 and D426.12). Do these after J-IG-17 and before GS1 R1. Set up first: a Project with one video clip of 15 s or more on the Clip track, and a script of at least 40 lines (any text; paste the same paragraph several times).

#### J3-1. A smaller text size (J-IG-20)

1. Tap "Adicionar" (app.add pt-BR.json:11), then "Gravar" (capture.open pt-BR.json:633). You should see the camera screen with the camera picture.
2. Tap the chip "Teleprompter" (capture.prompter pt-BR.json:720). You should see the sheet "Teleprompter" (capture.prompter.title pt-BR.json:721) with the "Roteiro" (capture.prompter.script pt-BR.json:722) box.
3. Paste the script into "Roteiro" (capture.prompter.script pt-BR.json:722). You should see the text in the box.
4. Make sure "Mostrar por cima da câmera" (capture.prompter.show pt-BR.json:728) is on. You should see its switch on.
5. Drag the text size slider all the way to the left. You should see its label read "Tamanho do texto: 14" ("Tamanho do texto: {n}" (capture.prompter.size pt-BR.json:725) with 14).
6. Tap "Pronto" (capture.done pt-BR.json:642). You should see the text box over the camera with small text, many more lines than before (about three times as many as at the old smallest size).
7. Read the text from about 50 cm. You should see it still readable (write down whether it is).

Result: not confirmed

#### J3-2. Video, normal view: tap, slide and the grip bar (J-IG-18)

1. Tap the text once (do not record yet). You should see a round play sign in the middle of the box for a moment, and the text start to scroll (a practice run).
2. Tap the text again. You should see a pause sign for a moment, the text stop, and "Pausado. Toque para continuar." (capture.prompter.held pt-BR.json:732).
3. Tap it again. You should see it scroll on.
4. Put a finger on the text and slide it down about 3 cm, then let go. You should see the text follow your finger back up the script, stop while your finger is on it, and scroll on from there after you let go. The box itself does not move.
5. Slide the text up about 3 cm. You should see it jump ahead and scroll on.
6. Tap the text to pause it, then slide it down. You should see it move and stay paused ("Pausado. Toque para continuar." (capture.prompter.held pt-BR.json:732) still shown).
7. Tap the text to play it again. You should see it scroll on.
8. Put a finger on the short bar at the top middle of the box and drag it down about 2 cm. You should see the whole box move with your finger, and the text keep scrolling.
9. Drag the corner at the bottom right of the box. You should see the box change size.
10. Tap the round shutter "Gravar" (capture.record pt-BR.json:645) to start a take. You should see the take time count up and the text scroll from where it was.
11. While the take records, repeat steps 2 to 8 (tap, tap, slide down, slide up, pause and slide, play, grip). You should see the same as before, and the take keeps recording (its time keeps counting; nothing stops it).
12. Stop the take with the shutter "Parar" (capture.stop pt-BR.json:646). You should see a take card appear.

Result: not confirmed

#### J3-3. Video, full screen (J-IG-19)

1. Tap the expand icon in the top right corner of the text box (its name is "Tela cheia" (capture.prompter.full pt-BR.json:726)). You should see the text fill the whole camera area between the top bar and the bottom controls, the camera picture faintly visible behind it, and the icon turn into a shrink icon ("Sair da tela cheia" (capture.prompter.full_exit pt-BR.json:727)) in the top left corner of the text (in full screen it sits on the left, clear of the zoom and light controls on the right).
2. Look at the top bar and the bottom controls. You should see them all still there: the close button, the shutter, the chips, and the take cards.
3. Tap the shutter "Gravar" (capture.record pt-BR.json:645). You should see a take start, with the text in full screen.
4. Tap the text. You should see it pause, with the pause sign; tap again: it plays on.
5. Slide the text down, then up. You should see it follow your finger and keep playing after you let go.
6. Look for the grip bar and the corner. You should see neither (the box fills the area, so there is nothing to move).
7. Use Android's Back once (the gesture). You should see the text go back to its box, with no "Parar a gravação?" (capture.stop_ask.title pt-BR.json:690), and the take still recording.
8. Tap the expand icon again, then the shrink icon. You should see full screen open and close with one tap each, while the take records.
9. Stop the take with the shutter "Parar" (capture.stop pt-BR.json:646). You should see a take card appear.
10. Turn the Redmi sideways (with auto-rotate on) and tap the expand icon. You should see the text fill the camera area, with the shrink icon at its top left.
11. If the zoom slider "Zoom" (capture.zoom pt-BR.json:662) shows at the right, look at it and the shrink icon. You should see the zoom slider beside the text, not over the shrink icon.
12. Tap the shrink icon once. You should see the normal box again (one tap is enough). Turn the Redmi upright again.

Result: not confirmed

#### J3-4. Full screen is never forced (video; D426.7)

1. Tap the expand icon so the text is in full screen. You should see it fill the camera area.
2. Close the camera screen with "Fechar" (capture.close pt-BR.json:635), then open it again with "Gravar" (capture.open pt-BR.json:633). You should see the text open in full screen again (Juntu remembers it).
3. Tap the shrink icon ("Sair da tela cheia" (capture.prompter.full_exit pt-BR.json:727)). You should see the normal box, and the camera picture moving normally.
4. Close the camera screen and open it again. You should see the normal box (Juntu remembered the normal view).
5. At no point should Juntu switch to full screen by itself. You should see full screen only after you tap the expand icon.

Result: not confirmed

#### J3-5. Voice recording, normal view

1. Close the camera screen. In the editor, tap the tile "Roteiro" (voice.short.prompter pt-BR.json:612) beside Record. You should see the same sheet "Teleprompter" (capture.prompter.title pt-BR.json:721), with the same script.
2. Turn on "Mostrar ao gravar sua voz" (voice.prompter.show pt-BR.json:738). You should see its switch on.
3. Check that the text size label still reads "Tamanho do texto: 14" (capture.prompter.size pt-BR.json:725 with 14), then tap "Pronto" (capture.done pt-BR.json:642). You should see the text box over the top of the Short in the editor, with small text.
4. Do J3-2 steps 1 to 8 on this box (tap, tap, slide down, slide up, pause and slide, play, grip). You should see the same behavior over the Short; a tap never starts or stops the Short.
5. Tap the expand icon in the box's top right corner. You should see the text cover the whole Short.
6. Tap and slide the text there. You should see it pause, play and move as before; there is no grip.
7. Tap the shrink icon. You should see the normal box again.

Result: not confirmed

#### J3-6. Full screen is never forced (voice; D426.7)

1. Tap the expand icon so the text covers the Short. You should see it in full screen.
2. Close Juntu completely (swipe it away from the recent apps) and open it again. You should see the text open over the whole Short again (remembered).
3. Tap the shrink icon. You should see the normal box.
4. Tap Play ("Reproduzir" (app.play pt-BR.json:54)). You should see the Short play in the normal editor view (the text box hides while the Short plays without a recording); nothing opens in full screen.
5. Tap Pause ("Pausar" (app.pause pt-BR.json:52)), close Juntu and open it again. You should see the normal box.

Result: not confirmed

#### J3-7. Voice recording in the full-screen preview (J-IG-19, D426.5 Q5)

1. Tap "Tela cheia" (fullscreen.open_short pt-BR.json:215) beside the Short. You should see the Short fill the screen, the text box at its top, and a red Record button beside Play.
2. Do J3-2 steps 1 to 8 on the text there (tap, slide, grip). You should see the same behavior; a tap on the text never plays or pauses the Short.
3. Tap the text box's expand icon, tap and slide, then tap the shrink icon. You should see the text cover the Short and come back; tap and slide work in both.
4. Tap the red Record button ("Gravar" (voice.record pt-BR.json:602)). You should see the 3, 2, 1 (if "Contagem regressiva 3, 2, 1" (voice.count_first pt-BR.json:586) is on), then "Gravando…" (voice.recording pt-BR.json:603), the Short playing, and the text scrolling.
5. While it records, tap the text, then slide it. You should see it pause, play and move, and the recording go on.
6. Tap the X at the top right. You should see "Parar a gravação?" (capture.stop_ask.title pt-BR.json:690) with "Continuar gravando" (capture.stop_ask.keep pt-BR.json:691) and "Parar" (capture.stop_ask.stop pt-BR.json:692), over the full screen, and the recording still going.
7. Tap "Continuar gravando" (capture.stop_ask.keep pt-BR.json:691). You should see the question close and the recording go on, still in full screen.
8. Use Android's Back once. You should see "Parar a gravação?" (capture.stop_ask.title pt-BR.json:690) again; the recording goes on.
9. Tap "Parar" (capture.stop_ask.stop pt-BR.json:692). You should see the recording end, the full screen stay, and the red Record button back.
10. Tap the X. You should see the editor, with the new Voice Clip on the Voice track.

Result: not confirmed

#### J3-8. Split a Voice Clip (J-VO-12, D426.12 Q7)

1. With a Voice Clip of 4 s or more on the Voice track, tap it. You should see it selected, its panel ("Gravação 1 de 1" ("Gravação {n} de {total}" (voice.take.position pt-BR.json:616))), and at the bottom "Dividir" (editor.tool.split pt-BR.json:143) and "Aparar" (editor.tool.trim pt-BR.json:146). On the phone held upright only the Voice track shows under the ruler while the panel is open.
2. Move the Playhead into the middle of the Voice Clip (drag the timeline). You should see the Playhead line over the Voice Clip.
3. Tap "Dividir" (editor.tool.split pt-BR.json:143). You should see two Voice Clips meeting at the Playhead; the video clip is not cut.
4. Tap Play from a little before the cut. You should hear the voice run through the cut with no gap, click or jump.
5. Tap "Desfazer" (editor.tool.undo pt-BR.json:147). You should see one Voice Clip again; tap "Refazer" (editor.tool.redo pt-BR.json:140): two again.
6. Tap the ruler at the top of the timeline (nothing selected), then tap "Dividir" (editor.tool.split pt-BR.json:143) with the Playhead over the video. You should see the video clip cut, as before, and the Voice Clips unchanged. Tap "Desfazer" (editor.tool.undo pt-BR.json:147).
7. Select one half, move the Playhead outside it, and tap "Dividir" (editor.tool.split pt-BR.json:143). You should see the video cut, not the voice. Tap "Desfazer" (editor.tool.undo pt-BR.json:147).

Result: not confirmed

#### J3-9. Trim, move and delete a half (J-VO-12, D426.12 Q8)

1. Tap the right half. You should see it selected, with a handle on each edge.
2. Drag its right handle to the left. You should see it get shorter from its end; it cannot get shorter than half a second.
3. Drag its right handle to the right as far as it goes. You should see it stop at the end of its recording (or at the next Voice Clip, or the end of the Short).
4. Tap "Desfazer" (editor.tool.undo pt-BR.json:147). You should see its length back.
5. Drag its left handle to the right. You should see its start move later and its end stay.
6. Drag the middle of the selected half to the right. You should see it move on its own; the left half stays.
7. Tap Play over both halves. You should hear each half play its own part of the recording, at its new place.
8. Tap the left half, then "Excluir" (app.delete pt-BR.json:25) in its panel. You should see the left half gone and the right half where it was.
9. Tap "Desfazer" (editor.tool.undo pt-BR.json:147). You should see the left half back.

Result: not confirmed

#### J3-10. Takes on a half (J-VO-12, D426.12 Q9)

1. Tap a Voice Clip that has only one take, then "Gravar de novo" (voice.rerecord pt-BR.json:605) in its panel, and record a second take of about the same length. You should see "Gravação 2 de 2" ("Gravação {n} de {total}" (voice.take.position pt-BR.json:616)).
2. Split that Voice Clip in the middle with "Dividir" (editor.tool.split pt-BR.json:143). You should see two halves, each still showing two takes.
3. Tap the right half, then the left arrow beside "Gravação 2 de 2" to pick take 1. You should see "Gravação 1 de 2", and the right half keep its place and length (or get shorter if take 1 ends sooner).
4. Tap Play over the right half. You should hear the same stretch of take 1 that lies under the right half, not take 1 from its beginning.
5. Tap "Gravar de novo" (voice.rerecord pt-BR.json:605) on the right half and record a short take. You should see "Gravação 3 de 3" on that half, which now plays the new take from its start (as on a whole clip).
6. On the right half, tap the left arrow twice to pick take 1. You should see "Gravação 1 de 3", and the right half back at its place and length.
7. Tap Play over the right half. You should hear the same stretch of take 1 as in step 4 (the part under the right half), not take 1 from its beginning.

Result: not confirmed

#### J3-11. The APK's full screen

1. In the APK, open the full-screen preview with "Tela cheia" (fullscreen.open_short pt-BR.json:215). You should see the Short fill the app, with Android's status bar and navigation still visible (Android's WebView does not hide them; this is expected, D426.5).
2. Close it with the X. You should see the editor.

Result: not confirmed

### GS1 checks R1 to R9 (native Google sign-in)

Google's own screens (account list, consent screen, file picker) are Google's text, not Juntu's; they are described, not quoted. Android's and HyperOS's menu words are not Juntu's either.

#### R1. Google Play services

1. Open Configurações > Apps > Gerenciar apps (wording not confirmed) and search Google Play services (Android's name; it may show as Serviços do Google Play, wording not confirmed). You should see it in the results, installed and enabled.
2. Only if it is missing: stop and tell the coordinator (the native sign-in needs it). You should see no need for this when step 1 passed.

Result: not confirmed

#### R2. Connect YouTube (account A)

1. Open Juntu (the new APK is already installed, Install; do not install again). You should see Juntu open as at the end of Install.
2. Tap "Conectar ao YouTube" (youtube.connect pt-BR.json:622). You should see Google's account list as a phone screen, not a page inside Juntu.
3. Pick account A. You should see Google's consent screen show the Drive project's app name (GS1 plan section 2.3).
4. Allow both YouTube permissions. You should see either "Enviando para {channel} ({account})" (youtube.connected_to pt-BR.json:625) or "Enviando com {account}" (youtube.connected_account pt-BR.json:624), with account A.

Result: not confirmed

#### R3. Connect Google Drive (account B)

1. Tap "Conectar ao Google Drive" (drive.connect pt-BR.json:97). You should see Google's account list as a phone screen.
2. Pick account B (not A) and allow. You should see "Conectado como {email}" (drive.connected_as pt-BR.json:103) with B, and YouTube still showing A.

Result: not confirmed

#### R4. Tokens after an hour

1. Close Juntu (swipe it away), wait more than one hour, and open it again. Write down the time of day. You should see Juntu open again (not confirmed: whether YouTube and Google Drive show as connected).
2. Save a Short to Drive. Write down the time of day. You should see no Google screen, and the save start.
3. Tap "Enviar para o YouTube" (upload.action pt-BR.json:547). You should see Google's account list, as on the iPad.
4. Pick A. You should see "Enviando para o YouTube… {percent}%" (upload.progress pt-BR.json:557).

Result: not confirmed

#### R5. Drive projects from the iPad

1. In the Google Drive sheet ("Google Drive" (drive.title pt-BR.json:116)), open "Projetos no Drive" (drive.projects pt-BR.json:119). You should see the projects made on the iPad with account B (this works because `drive.file` belongs to the Drive project).

Result: not confirmed

#### R6. Import from Google Drive (native Picker)

1. In the Gallery, tap "Google Drive" (import.google_drive pt-BR.json:268) beside "Escolher arquivos" (app.choose_files pt-BR.json:13) (the button reads "Importar do Google Drive" (drive.import pt-BR.json:107) only while the Library is empty; on "Neste celular" (gallery.phone pt-BR.json:243) the chip "Drive" (gallery.drive pt-BR.json:227) does the same). You should see Google's file picker as a phone screen.
2. Pick one video and one photo. You should see both import.
3. Open the picker again and press Back in it. You should see no error message.
4. Only if the picker cannot open, look at the Gallery. You should see "O Google Drive não abriu. Confira sua conexão e tente de novo." (drive.picker_failed pt-BR.json:114).

Result: not confirmed

#### R7. Use another account on Drive

1. In the Drive sheet, tap "Usar outra conta do Google" (drive.switch_account pt-BR.json:115). You should see Google's account list.
2. Pick A. You should see "Conectado como {email}" (drive.connected_as pt-BR.json:103) show A.
3. Switch back to B the same way. You should see "Conectado como {email}" (drive.connected_as pt-BR.json:103) show B.

Result: not confirmed

#### R8. Disconnect Drive, YouTube stays

1. Tap "Desconectar do Google Drive" (drive.disconnect pt-BR.json:104). You should see the question "Desconectar? Seus projetos continuam neste aparelho e no Drive. A sincronização para até você conectar de novo." (drive.disconnect.confirm pt-BR.json:105) followed by "O YouTube continua conectado." (drive.disconnect.youtube_stays pt-BR.json:106), with "Cancelar" (app.cancel pt-BR.json:12) and "Desconectar do Google Drive" (drive.disconnect pt-BR.json:104).
2. Tap "Desconectar do Google Drive" (drive.disconnect pt-BR.json:104) in the question. You should see the question close and "Conectar ao Google Drive" (drive.connect pt-BR.json:97) offered again (not confirmed).
3. Upload a Short to YouTube. You should see it work ("Enviando para o YouTube… {percent}%" (upload.progress pt-BR.json:557)).
4. Tap "Conectar ao Google Drive" (drive.connect pt-BR.json:97) and pick B. You should see the account list, then Drive connected with B.

Result: not confirmed

#### R9. No connection

1. Turn airplane mode on. You should see the airplane icon in the status bar (not confirmed).
2. Tap "Conectar ao Google Drive" (drive.connect pt-BR.json:97). You should see "O login do Google não terminou. Tente de novo." (drive.connect.failed pt-BR.json:100) and no crash.
3. Turn airplane mode off and tap "Conectar ao Google Drive" (drive.connect pt-BR.json:97) again. You should see the account list, and after picking B, "Conectado como {email}" (drive.connected_as pt-BR.json:103).

Result: not confirmed

### Decided notes (not steps)

- **Openverse and Freesound effects are not used.** Kenney's 315 CC0 effects meet J-MU-8. Decided (D407.18); nothing to test.
- **J-DV-3 step 2 (open question, not a Redmi step):** the free single-compositor stack spike, left "not decided" by Daniel (D366.13). Nothing to build or test here. Question for Daniel: decide whether that spike should be done.

### Known lows (kept, not fixed)

- Music in the Gallery lists all audio files on the phone (no IS_MUSIC filter), so voice notes or ringtones can show among songs.
- Effect previews need the network in the web build (the effects themselves are kept offline after one visit).
- The dist build's worker cache grows when dist/ is served over http (no deploy does that).
- Google's web Picker gives no focus event on close (harmless).
- The Gallery thumbnail cache is never trimmed, and can show an old thumbnail after an item is edited in place.
- The Strip select bounce replays after a drag.
- Retry after a failed "Mostrar mais" (gallery.show_more pt-BR.json:256) starts from page 1, and a failed album read shows as a list failure ("Não deu para ler as mídias do celular." (gallery.list_failed pt-BR.json:230)).
- The "Neste celular" (gallery.phone pt-BR.json:243) tab loads items while the "Biblioteca" (app.library pt-BR.json:45) tab shows.
- A failed thumbnail write can leave a temporary file in the thumbnail cache.
- on iPad, if Record does nothing after an audio interruption (call, Siri), reload the app
- The Java Gallery code has never run on a device (this session is its first run).

### Report back

For each check: passed, or what you saw instead (a screenshot helps). Add the times of day for R4. For check 49, keep "not confirmed" for the phone-to-phone transfer until it has been tried. Answer the J-DV-3 step 2 question (decide or leave open).

## Português (Brasil)

### O que é este arquivo

Esta é uma sessão de teste no Redmi para tudo o que foi feito desde o último teste no Redmi (JB2, feito a partir de `3d9a92b`). O Daniel pediu que todo o trabalho do Juntu fosse feito primeiro e testado no Redmi uma vez só, no fim (D407.16, de novo em D426.26). O C3 traz tudo o que o C2 trazia (o C2 nunca foi testado no Redmi) e mais as linhas do JO3: o teleprompter (J-IG-18 a J-IG-20) e dividir a voz (J-VO-12). Ele traz, nesta ordem: o GS1 R0 no APK antigo, a instalação do APK novo, as verificações 1 a 51 do FL9, as linhas feitas antes do JO1 que nunca foram para o Redmi, as linhas do JO1, as correções das revisões, o J-IG-17, as linhas do JO3 (J3-1 a J3-11) e as verificações R1 a R9 do GS1. As verificações do C2 ficaram como eram; só os números de linha das citações mudaram (duas chaves novas). No fim há duas notas já decididas e a lista dos problemas baixos conhecidos.

- **Celular:** Redmi Note 13 Pro (MIUI / HyperOS), idioma do sistema português do Brasil.
- **App:** APK de teste (debug) do Juntu `jo1-build-1`, applicationId `app.juntu.app`, feito a partir de C3 = commit `e90a8cb` no branch `jo1-build-1` (o C2 = `2d9a702` com o trabalho do JO3 e do JO4 e a correção do JO5). O carimbo de versão no app começa com `0.1.0 e90a8cb`.
- **Arquivo do APK:** `apk/juntu-debug.apk` no repositório `sellspark-ai/juntu-device-test`, 9881287 bytes (cerca de 9,9 MB). O sha256 dele (também em `apk/SHA256SUMS.txt`):

```
a91329880e4c6115bfbb983187d5f5658856c08a14d1bbc856953abb1e229d6c  juntu-debug.apk
```

- **Versão web (Chrome no Redmi, e o iPad):** https://sellspark-ai.github.io/juntu-device-test/app/, feita a partir do mesmo commit `e90a8cb`; o sha256 do `index.html` é `98c0eda4d133070c8b6375ab6f9bb669629677ed9f546127026ae480f1dad157` (também no `SHA256SUMS.txt` dessa pasta).
- Nada vai para `sellspark-ai/juntu-device-test` antes do sinal do coordenador 113 e da linha de publicação do Daniel. Comece só quando os dois arquivos estiverem lá.

### Como ler

- Cada passo é uma ação, seguida do que você deve ver. As palavras do próprio Juntu estão em português, exatamente como estão em `app/src/brand/pt-BR.json` em `e90a8cb`, seguidas da chave e da linha, assim: (chave pt-BR.json:LINHA). Um script conferiu cada uma com o arquivo.
- Palavras entre chaves, como `{percent}`, `{size}` ou `{n}`, são preenchidas pelo app (um número, um tamanho, um nome). Um texto com plural aparece só com a forma que serve, onde `#` é o número.
- Palavras que não são do Juntu (Android, MIUI / HyperOS, Chrome, as telas do próprio Google, os nomes das músicas da Incompetech, os nomes dos efeitos na lista de efeitos) não estão no pt-BR.json. Elas aparecem sem chave. Nomes de menus do Android ou do MIUI que não puderam ser confirmados levam "(nome não confirmado)".
- "APK" é o app Juntu instalado. "Chrome" é a versão web do Juntu aberta no Chrome do Redmi.
- Toda verificação termina com "Resultado: não confirmado". Troque por "passou" ou pelo que você viu (uma captura de tela ajuda).

### Ordem

1. **Primeiro o GS1 R0, no APK antigo.** O R0 registra o que o APK antigo faz, então precisa ser feito antes de instalar o APK novo. Você deve ver o resultado do R0 anotado antes de começar a Instalação.
2. **Instale** o APK novo. Você deve ver o Juntu abrir com os dados antigos (passos 7 e 8 da Instalação).
3. **Verificações 1 a 51 do FL9**, em ordem. Você deve ver cada verificação terminar com a linha Resultado preenchida.
4. **Linhas feitas antes do JO1** (FL1), depois **as linhas do JO1**, depois **as correções das revisões** e o **J-IG-17**. Você deve ver cada uma terminar com a linha Resultado preenchida.
5. **As linhas do JO3**, J3-1 a J3-11 (o teleprompter e dividir a voz), em ordem. Você deve ver cada uma terminar com a linha Resultado preenchida.
6. **Verificações R1 a R9 do GS1**, na ordem do GS1. O R2 começa com "instale o APK novo": isso já foi feito no passo 2, então não instale de novo. Você deve ver cada verificação R terminar com a linha Resultado preenchida.

Antes de qualquer verificação que conecta o Google Drive ou o YouTube, os cinco passos do Daniel no console do Google Cloud em `docs/plans/2026-11-19-gs1/plan.md`, seção 4, precisam estar feitos (todos no projeto do Drive). Sem o passo do cliente Android, toda conexão termina em "O login do Google não terminou. Tente de novo." (youtube.connect_failed pt-BR.json:623). Se o login do Google falhar numa verificação do FL9, faça o GS1 R1 (Google Play services) e conte o que aconteceu.

### GS1 R0. APK antigo, antes de instalar o novo

1. Com o APK antigo do Juntu ainda instalado, abra o Juntu. Você deve ver o Juntu abrir como antes.
2. Toque em "Conectar ao YouTube" (youtube.connect pt-BR.json:622). Você deve ver o Juntu começar o login do Google e depois uma página de erro do Google ou nenhuma janela (a página é do Google, não é texto do Juntu).
3. Espere alguns segundos. Você deve ver "O login do Google não terminou. Tente de novo." (youtube.connect_failed pt-BR.json:623).
4. Anote o que apareceu. Isso registra, no celular, o bloqueio de WebView que o Google documenta. Você deve ver o Juntu ainda aberto, com "Conectar ao YouTube" (youtube.connect pt-BR.json:622) ainda oferecido (não confirmado).

Resultado: não confirmado

### Instalação

1. No Redmi, abra o Chrome e vá para https://sellspark-ai.github.io/juntu-device-test/apk/juntu-debug.apk (o arquivo fica no repositório `sellspark-ai/juntu-device-test`, pasta `apk`; ele tem 9881287 bytes). Você deve ver o Chrome começar a baixar `juntu-debug.apk`, ou perguntar se quer manter o arquivo (não confirmado).
2. Se o Chrome perguntar se quer manter o arquivo, mantenha (palavras do Chrome). Você deve ver o download terminar, com `juntu-debug.apk` na lista de Downloads do Chrome (não confirmado). O arquivo fica em Arquivos > Downloads (o app do MIUI pode se chamar Gerenciador de arquivos; nome não confirmado).
3. Opcional: confira o sha256. Num computador, baixe o mesmo arquivo de https://sellspark-ai.github.io/juntu-device-test/apk/juntu-debug.apk e rode `sha256sum juntu-debug.apk`. Você deve ver `a91329880e4c6115bfbb983187d5f5658856c08a14d1bbc856953abb1e229d6c  juntu-debug.apk`, igual à linha de `juntu-debug.apk` em `apk/SHA256SUMS.txt`. Se não bater, pare e não instale.
4. Permita instalações pelo Chrome na primeira vez (passos 4.1 a 4.5 abaixo). Você deve ver, no fim do passo 4.5, a tela de instalação do Android para o Juntu (não confirmado).
   1. Toque no arquivo baixado (na lista de Downloads do Chrome, ou em Arquivos > Downloads). Você deve ver a tela de instalação do Android para o Juntu ou um aviso de que instalações desta fonte estão bloqueadas (não confirmado).
   2. Se o celular bloquear, toque em Configurações no aviso (nome não confirmado). Você deve ver a permissão de instalação do Chrome, com a chave Permitir desta fonte (nome não confirmado).
   3. Ligue Permitir desta fonte (nome não confirmado). Você deve ver a chave ligada (não confirmado).
   4. Opcional: abra Configurações > Apps > Permissões > Instalar apps desconhecidos > Chrome (nome não confirmado; o MIUI mais antigo chama de Fontes desconhecidas, nome não confirmado). Você deve ver a mesma chave ligada ali também (não confirmado).
   5. Volte para a tela de instalação. Você deve ver a tela de instalação do Android para o Juntu (não confirmado).
5. Instale por cima do APK antigo (passos 5.1 a 5.3 abaixo). **Não** desinstale o Juntu antigo antes: desinstalar apaga as gravações e os Projetos do Juntu no celular. O APK novo é assinado com a mesma chave de debug e tem o mesmo applicationId, então ele instala por cima do antigo. Você deve ver, no fim, o Android dizer que o app foi instalado (não confirmado).
   1. O Android pergunta se quer atualizar o app que já existe; toque em Atualizar ou Instalar (palavras do Android, não confirmado). Você deve ver o Android instalar o app, com um indicador de progresso (não confirmado).
   2. Se a verificação de segurança do MIUI ou o Google Play Protect avisar sobre um app desconhecido, escolha instalar mesmo assim (Instalar mesmo assim ou parecido; nome não confirmado). Você deve ver a instalação continuar (não confirmado).
   3. Se o Android disser que o app não foi instalado porque entra em conflito com um app existente, pare e avise: não desinstale. Você deve ver o Juntu antigo ainda no celular, sem mudança (não confirmado).
6. Toque em Abrir (palavras do Android, não confirmado), ou abra o Juntu pela tela inicial. Você deve ver o Juntu iniciar (não confirmado: no editor ou no último Projeto).
7. Olhe a primeira tela. Você deve ver o Juntu em português, com o editor e os Projetos como antes, e o Android sem pedir nenhuma permissão nova na instalação (a única permissão nova, VIBRATE para o J-LM-7, é uma permissão normal, sem pergunta).
8. Confira que os dados do Juntu ficaram: toque em "Mais" (app.more pt-BR.json:22) e depois em "Projetos" (projects.title pt-BR.json:785). Instalar por cima do APK antigo mantém os dados do Juntu (gravações, Projetos, a Biblioteca) porque o APK antigo e o novo são assinados com a mesma chave de debug (SHA-256 do certificado `DA:9F:DA:26:73:30:F6:CE:18:A8:B0:FD:16:97:F5:41:8A:A9:BC:C2:AB:A1:AF:4F:BB:CC:D5:33:1F:BC:83:24`, conforme `app/android/app/README-keystore.md`) e têm o mesmo applicationId. Você deve ver os Projetos antigos ainda na lista e, de volta ao editor, em "Adicionar" (app.add pt-BR.json:11), os vídeos, fotos e músicas antigos ainda na aba "Biblioteca" (app.library pt-BR.json:45).

Resultado: não confirmado

### Verificações 1 a 51 do FL9 (APK, a não ser que a verificação diga Chrome)

São as verificações do FL9 do JB2 (`docs/handoff/jb2-redmi-steps.md`), mantidas como eram, com cada citação conferida de novo em `e90a8cb` e os passos que tinham duas ações divididos em dois. Desde o JB2, "Adicionar" (app.add pt-BR.json:11) abre a Galeria na aba "Neste celular" (gallery.phone pt-BR.json:243); "Gravar" (capture.open pt-BR.json:633) e "Escolher arquivos" (app.choose_files pt-BR.json:13) continuam no alto dela, e a Biblioteca é a aba "Biblioteca" (app.library pt-BR.json:45).

#### 1. Câmera (parte 27 H1)

1. Abra o Juntu (o APK novo já está instalado, Instalação). Você deve ver o editor (não confirmado: ele pode abrir no último Projeto).
2. Toque em "Adicionar" (app.add pt-BR.json:11). Você deve ver a Galeria, com "Gravar" (capture.open pt-BR.json:633) no alto.
3. Toque em "Gravar" (capture.open pt-BR.json:633). Você deve ver o Android pedir a câmera e o microfone (texto do Android), só na primeira vez.
4. Permita os dois. Você deve ver a imagem ao vivo.
5. Segure o celular em pé. Você deve ver os chips "Moldura 9:16" (capture.frame pt-BR.json:661), "Grade" (capture.grid pt-BR.json:660), "Temporizador: {value}" (capture.timer pt-BR.json:654), "Teleprompter" (capture.prompter pt-BR.json:720) e "Duração: {value}" (capture.limit pt-BR.json:655), e a chave "Vídeo" (capture.mode.video pt-BR.json:643) / "Foto" (capture.mode.photo pt-BR.json:644), acima ou abaixo da imagem, nunca por cima.
6. Vire o celular de lado. Você deve ver o botão de gravar numa barra na borda direita.
7. Grave um clipe curto com "Gravar" (capture.record pt-BR.json:645) e pare. Você deve ver um cartão de gravação para ele.
8. Mude para "Foto" (capture.mode.photo pt-BR.json:644) e toque em "Tirar foto" (capture.take_photo pt-BR.json:647). Você deve ver um cartão para a foto.
9. Abra Configurações > Apps > Juntu > Permissões (nome não confirmado). Você deve ver Câmera e Microfone como permitidos (palavras do Android).
10. Desligue Câmera, volte ao Juntu e abra "Gravar" (capture.open pt-BR.json:633) de novo. Você deve ver "Permita a câmera para o Juntu nas Configurações do aparelho e tente de novo." (capture.cam_denied_android pt-BR.json:700) acima de "Tentar de novo" (capture.retry pt-BR.json:707).
11. Ligue Câmera de novo e toque em "Tentar de novo" (capture.retry pt-BR.json:707). Você deve ver a imagem ao vivo voltar.

Resultado: não confirmado

#### 2. A prévia do painel de Legenda

1. Com o celular em pé, toque numa legenda na linha do tempo. Você deve ver a legenda selecionada e "Legenda" (editor.tool.subtitle pt-BR.json:145) na fileira de ferramentas (não confirmado).
2. Toque em "Legenda" (editor.tool.subtitle pt-BR.json:145). Você deve ver o vídeo com pelo menos uns 40 % da altura, a fileira de gravação escondida e um botão redondo de reproduzir no canto inferior esquerdo do vídeo, que o TalkBack lê como "Reproduzir" (app.play pt-BR.json:54).
3. Toque nesse botão. Você deve ver o Short tocar com o painel aberto, e o TalkBack agora ler o botão como "Pausar" (app.pause pt-BR.json:52).
4. Toque nele de novo. Você deve ver o Short pausar.
5. Abra, um de cada vez, "Transição" (editor.transition.title pt-BR.json:159), "Reenquadrar" (editor.tool.reframe pt-BR.json:141), "Filtro de pele" (editor.tool.skin pt-BR.json:793) e "Velocidade" (editor.tool.speed pt-BR.json:142). Você deve ver a mesma prévia e o mesmo botão de reproduzir em cada um.
6. Abra "Transição" (editor.transition.title pt-BR.json:159) de novo e deixe aberto. Você deve ver "Aplicar a todas as transições" (editor.transition.apply_all pt-BR.json:152) inteiro, sem rolar.

Resultado: não confirmado

#### 3. O painel de Crédito em 360 px

1. Toque numa música da "Biblioteca de músicas" (music.from_library pt-BR.json:421). Você deve ver a música selecionada, com "Crédito" (credit.tool pt-BR.json:90) na fileira de ferramentas (não confirmado).
2. Toque em "Crédito" (credit.tool pt-BR.json:90). Você deve ver o texto do crédito numa caixa própria que rola e "Copiar crédito" (credit.copy pt-BR.json:81) sempre à vista.
3. Adicione uma segunda música sem crédito (um MP3 seu, com "MP3 dos Arquivos" (music.from_files pt-BR.json:419)). Você deve ver uma segunda faixa de música na linha do tempo.
4. Toque na primeira música. Você deve ver a primeira faixa de música selecionada.
5. Toque em "Crédito" (credit.tool pt-BR.json:90) de novo. Você deve ver "{track} está sem o crédito completo, então não pode ir para o YouTube. Selecione a {select} na linha do tempo para removê-la." (credit.missing_other pt-BR.json:86), com {track} e {select} preenchidos com o nome da faixa, feito a partir de "Faixa {n}" (app.track_n pt-BR.json:76) (por exemplo Faixa 2).
6. Abra "Crédito" (credit.tool pt-BR.json:90) num MP3 do Kevin MacLeod com as tags mudadas. Você deve ver "A {track} é "{title}" de Kevin MacLeod? Se for, o Juntu coloca o crédito no YouTube." (credit.unsure pt-BR.json:92) com "Sim, adicionar crédito" (credit.confirm pt-BR.json:78) numa linha só.

Resultado: não confirmado

#### 4. O aviso dos termos na folha de envio (APK ou Chrome)

1. Exporte. Você deve ver "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170) quando terminar.
2. Toque em "Enviar para o YouTube" (upload.action pt-BR.json:547) e ainda não conecte. Você deve ver, logo acima do botão principal, "Ao tocar em "{button}", você certifica que o conteúdo enviado está em conformidade com os Termos de Serviço do YouTube (incluindo as Diretrizes da Comunidade do YouTube) em {url}. Não viole os direitos autorais nem os direitos de privacidade de terceiros." (upload.notice pt-BR.json:580), com {button} preenchido com "Conectar ao YouTube" (youtube.connect pt-BR.json:622), o link "Termos de Serviço do YouTube" (youtube.terms pt-BR.json:629), e "Copiar crédito" (credit.copy pt-BR.json:81) e "Cancelar" (app.cancel pt-BR.json:12) sempre visíveis.
3. Ligue o modo avião. Você deve ver "Sem internet. Conecte-se para enviar." (upload.offline pt-BR.json:548) e o botão de enviar desligado.
4. Desligue o modo avião. Você deve ver o botão de enviar voltar.

Resultado: não confirmado

#### 5. O botão do roteiro

1. Olhe embaixo do microfone, na fileira de gravação. Você deve ver "Roteiro" (voice.short.prompter pt-BR.json:612) inteiro.
2. Toque nele. Você deve ver "Teleprompter" (capture.prompter.title pt-BR.json:721) abrir, com o campo "Roteiro" (capture.prompter.script pt-BR.json:722).

Resultado: não confirmado

#### 6. A frase antes do crédito (parte 21)

1. Coloque uma faixa da "Biblioteca de músicas" (music.from_library pt-BR.json:421) num Short. Você deve ver ""{title}" adicionada. O crédito foi salvo junto." (music.added pt-BR.json:390) e a faixa na linha do tempo.
2. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175) abrir, com "Ao salvar neste aparelho, o vídeo não leva descrição. Cole este crédito onde publicar." (credit.lead.export pt-BR.json:82) acima do crédito.
3. Exporte e espere "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170). Você deve ver o mesmo "Ao salvar neste aparelho, o vídeo não leva descrição. Cole este crédito onde publicar." (credit.lead.export pt-BR.json:82) acima do crédito ali também, e o vídeo em pé com cerca de metade da largura da tela, com o botão de salvar à vista.

Resultado: não confirmado

#### 7. Excluir depois de Dividir (parte 22 M1)

1. Num Short com dois clipes, toque no primeiro clipe. Você deve ver, na fileira de ferramentas e sem deslizar, "Dividir" (editor.tool.split pt-BR.json:143), logo depois "Excluir" (app.delete pt-BR.json:25) e depois "Aparar" (editor.tool.trim pt-BR.json:146).
2. Deslize até o fim da fileira de ferramentas (ou toque em "Mais ferramentas" (editor.tools.more_right pt-BR.json:150)). Você deve ver que as duas últimas são "Mover para a esquerda" (app.move_left pt-BR.json:47) e "Mover para a direita" (app.move_right pt-BR.json:48).

Resultado: não confirmado

#### 8. Cartões de música com nome (parte 22 M2)

1. Salve "8bit Dungeon Boss" (nome de música, não é texto do Juntu) pela "Biblioteca de músicas" (music.from_library pt-BR.json:421). Você deve ver a música na "Biblioteca" (app.library pt-BR.json:45) como um cartão de música (não confirmado).
2. Na "Biblioteca" (app.library pt-BR.json:45), toque no botão de remover desse cartão. Você deve ver "Remover da Biblioteca?" (gallery.remove_title pt-BR.json:251) e o cartão nomeado por "{title}, {duration}" (gallery.card_music_named pt-BR.json:222), lido como 8bit Dungeon Boss, 0:20,0.
3. Toque em "Cancelar" (app.cancel pt-BR.json:12) e olhe o cartão do seu próprio MP3. Você deve ver que ele ainda diz "Música, {duration}" (gallery.card_music pt-BR.json:221) com a duração.
4. Ligue o TalkBack e toque no botão de remover do cartão 8bit Dungeon Boss. Você deve ouvir o TalkBack ler "Remover da Biblioteca: {item}" (gallery.remove_item pt-BR.json:249), com {item} como 8bit Dungeon Boss, 0:20,0.

Resultado: não confirmado

#### 9. A pergunta de não salvo (partes 22 H1, 24 M3)

1. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175) com "Este aparelho" (export.dest.device pt-BR.json:176) e "Google Drive" (export.dest.drive pt-BR.json:177).
2. Com "Este aparelho" (export.dest.device pt-BR.json:176) ligado e "Google Drive" (export.dest.drive pt-BR.json:177) desligado, exporte. Você deve ver "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170) quando terminar.
3. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver "O vídeo exportado ainda não foi salvo." (export.unsaved.title pt-BR.json:198), "Se fechar agora, você precisa exportar de novo. Seu projeto continua salvo." (export.unsaved.body pt-BR.json:199), "Voltar" (export.unsaved.keep pt-BR.json:200) e "Descartar" (export.unsaved.discard pt-BR.json:201) (em vermelho).
4. Toque em "Voltar" (export.unsaved.keep pt-BR.json:200). Você deve ver a tela de exportação pronta de novo.
5. Toque em "Salvar no celular" (export.save_to_phone pt-BR.json:174). Você deve ver "Salvo na sua galeria (Movies/Juntu)." (app.saved_gallery pt-BR.json:60).
6. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver a tela fechar sem pergunta.
7. Repita os passos 1 a 3 e toque em "Descartar" (export.unsaved.discard pt-BR.json:201). Você deve ver o editor, com a barra do alto ainda dizendo "Salvo" (editor.saved pt-BR.json:135).
8. Nada a fazer aqui: com "Google Drive" (export.dest.drive pt-BR.json:177) também ligado, veja a verificação 31; com só "Google Drive" (export.dest.drive pt-BR.json:177) ligado, veja as verificações 23 e 32. Você deve ver, nessas verificações, a pergunta de Fechar que serve para cada caso.

Resultado: não confirmado

#### 10. As frases de permissão (parte 23)

1. Tire o microfone do Juntu em Configurações > Apps > Juntu > Permissões (nome não confirmado). Você deve ver o microfone como não permitido ali (não confirmado).
2. No editor, toque no "Gravar" (voice.record pt-BR.json:602) vermelho. Você deve ver que nenhuma gravação começa, "Permita o microfone para o Juntu nas Configurações do aparelho e tente de novo." (voice.permission.denied_android pt-BR.json:599), e em lugar nenhum as palavras Safari, Ajustes ou iPad.
3. Devolva o microfone. Você deve ver o microfone como permitido de novo em Configurações > Apps > Juntu > Permissões (nome não confirmado).

Resultado: não confirmado

#### 11. Cartão de gravação (partes 24 H1, 24b, 30, 37, 37b, 37c)

1. Google Drive desligado. Toque em "Adicionar" (app.add pt-BR.json:11). Você deve ver a Galeria com "Gravar" (capture.open pt-BR.json:633) no alto.
2. Toque em "Gravar" (capture.open pt-BR.json:633). Você deve ver a câmera abrir com a imagem ao vivo e a pílula "Gravações ficam no Juntu" (capture.dest.device pt-BR.json:637).
3. Toque na pílula. Você deve ver "Onde ficam as gravações" (capture.dest.title pt-BR.json:639) com "Google Drive" (capture.dest.drive_switch pt-BR.json:640) e "No Juntu" (capture.dest.device_switch pt-BR.json:641).
4. Toque em "Pronto" (capture.done pt-BR.json:642). Você deve ver a folha fechar.
5. Toque em "Gravar" (capture.record pt-BR.json:645) e grave alguns segundos. Você deve ver o tempo contar.
6. Toque em "Parar" (capture.stop pt-BR.json:646). Você deve ver "Terminando a gravação" (capture.saving pt-BR.json:652) por um momento e depois o cartão "No Juntu, {size}" (capture.take.held pt-BR.json:672) ao lado de "Salvar no celular" (export.save_to_phone pt-BR.json:174) (não "Baixar" (capture.download pt-BR.json:714)).
7. Toque em "Salvar no celular" (export.save_to_phone pt-BR.json:174) uma vez. Você deve ver "Preparando" (capture.preparing pt-BR.json:715) e depois "Salvou? Remover a cópia do Juntu" (capture.saved_ask pt-BR.json:718) com "Remover" (capture.remove pt-BR.json:679) e "Manter" (capture.keep pt-BR.json:682).
8. Toque em "Manter" (capture.keep pt-BR.json:682). Você deve ver "Salvo neste aparelho" (capture.saved pt-BR.json:719), e a gravação na Galeria (o app de galeria do MIUI), álbum Juntu (Movies/Juntu).
9. Mude para "Foto" (capture.mode.photo pt-BR.json:644) e toque em "Tirar foto" (capture.take_photo pt-BR.json:647). Você deve ver o cartão dela com "Adicionar ao Projeto" (capture.add_project pt-BR.json:710) e "Salvar no celular" (export.save_to_phone pt-BR.json:174); salva, ela vai para Pictures/Juntu.
10. Volte para "Vídeo" (capture.mode.video pt-BR.json:643) e mude "Duração: {value}" (capture.limit pt-BR.json:655) de "Sem limite" (capture.no_limit pt-BR.json:657) para "{n} s" (capture.seconds pt-BR.json:658) com {n} = 15. Você deve ver o chip dizer Duração: 15 s.
11. Toque em "Gravar" (capture.record pt-BR.json:645) e espere 15 s. Você deve ver "Parou no limite de duração. A gravação ficou no Juntu." (capture.stopped_limit pt-BR.json:683), sem nada cortado.
12. Pense no cartão desde a gravação até o salvamento de verdade. Você não deve ter visto, em nenhum momento antes do salvamento de verdade, as palavras Salvando ou salva.
13. Só se um salvamento falhar, olhe o cartão. Você deve ver "Não funcionou. Tente de novo." (capture.failed pt-BR.json:697), nunca "Salvo neste aparelho" (capture.saved pt-BR.json:719).

Resultado: não confirmado

#### 12. A pergunta da lixeira (parte 25 M2)

1. Numa gravação não salva, toque na lixeira. Você deve ver "Remover esta gravação do Juntu? Ela ainda não foi salva em outro lugar." (capture.remove_ask.unsaved pt-BR.json:680).
2. Toque em "Manter" (capture.keep pt-BR.json:682). Você deve ver a gravação ainda ali.
3. Salve essa gravação com "Salvar no celular" (export.save_to_phone pt-BR.json:174) e "Manter" (capture.keep pt-BR.json:682). Você deve ver "Salvo neste aparelho" (capture.saved pt-BR.json:719).
4. Toque na lixeira dela. Você deve ver "Remover esta gravação do Juntu? A cópia salva continua onde você salvou." (capture.remove_ask.saved pt-BR.json:681), sem Fotos e sem Google Drive no texto.

Resultado: não confirmado

#### 13. Cartão de gravação no Chrome (partes 28, 30, 32)

1. Abra a versão web do Juntu no Chrome, com o Google Drive desligado. Você deve ver o Juntu no Chrome, em português.
2. Grave uma gravação ("Adicionar" (app.add pt-BR.json:11), "Gravar" (capture.open pt-BR.json:633), "Gravar" (capture.record pt-BR.json:645), "Parar" (capture.stop pt-BR.json:646)). Você deve ver o cartão dela com "Baixar" (capture.download pt-BR.json:714) primeiro e "Compartilhar" (app.share pt-BR.json:64) em segundo, os dois inteiros.
3. Toque em "Compartilhar" (app.share pt-BR.json:64). Você deve ver "Pronto. Toque para compartilhar" (capture.ready_share pt-BR.json:717).
4. Toque de novo e envie para uma conversa. Você deve ver a folha de compartilhar do Android e depois a conversa.
5. Volte ao Juntu. Você deve ver que não há "Salvo neste aparelho" (capture.saved pt-BR.json:719), nem "Salvou? Remover a cópia do Juntu" (capture.saved_ask pt-BR.json:718), nem "Não funcionou. Tente de novo." (capture.failed pt-BR.json:697).
6. Toque em "Baixar" (capture.download pt-BR.json:714) uma vez. Você deve ver "Preparando" (capture.preparing pt-BR.json:715), o arquivo em Arquivos > Downloads e depois "Salvou? Remover a cópia do Juntu" (capture.saved_ask pt-BR.json:718) com "Remover" (capture.remove pt-BR.json:679) e "Manter" (capture.keep pt-BR.json:682). Só o download marca a gravação como salva.
7. Só se a cópia demorou mais que a janela de toque do Chrome, olhe o botão. Você deve ver "Pronto. Toque para salvar" (capture.ready_save pt-BR.json:716) no botão e nenhum download até tocar de novo.

Resultado: não confirmado

#### 14. Exportação pronta no Chrome (parte 27 M3)

1. No Chrome, exporte com "Este aparelho" (export.dest.device pt-BR.json:176) ligado. Você deve ver "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170), com "Baixar" (app.download pt-BR.json:28) como botão principal e "Compartilhar" (app.share pt-BR.json:64) embaixo.
2. Toque em "Compartilhar" (app.share pt-BR.json:64) e compartilhe numa conversa. Você deve ver a conversa e depois o Juntu de novo na exportação pronta.
3. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver "O vídeo exportado ainda não foi salvo." (export.unsaved.title pt-BR.json:198).
4. Toque em "Voltar" (export.unsaved.keep pt-BR.json:200). Você deve ver a exportação pronta de novo.
5. Toque em "Baixar" (app.download pt-BR.json:28). Você deve ver o download começar.
6. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver a tela fechar sem pergunta.

Resultado: não confirmado

#### 15. Voltar (parte 29; APK, depois Chrome)

1. Na exportação pronta, sem salvar, aperte Voltar do celular. Você deve ver "O vídeo exportado ainda não foi salvo." (export.unsaved.title pt-BR.json:198) com "Voltar" (export.unsaved.keep pt-BR.json:200) e "Descartar" (export.unsaved.discard pt-BR.json:201), e o Juntu ainda aberto.
2. Toque em "Voltar" (export.unsaved.keep pt-BR.json:200). Você deve ver a exportação pronta continuar.
3. Aperte Voltar de novo. Você deve ver a pergunta de novo.
4. Toque em "Descartar" (export.unsaved.discard pt-BR.json:201). Você deve ver o editor.
5. Abra "Adicionar" (app.add pt-BR.json:11) > "Gravar" (capture.open pt-BR.json:633) e, sem gravação em andamento, aperte Voltar. Você deve ver a câmera fechar e a Galeria.
6. Aperte Voltar de novo. Você deve ver a Galeria fechar.
7. No editor sem nada aberto, aperte Voltar. Você deve ver o Juntu sair como antes.

Resultado: não confirmado

#### 16. Voltar durante uma exportação (parte 31; APK, depois Chrome; um clipe de 10 s ou mais)

1. Exporte. Você deve ver o anel contar com a porcentagem.
2. Enquanto o anel conta, aperte Voltar. Você deve ver "Cancelar a exportação?" (export.cancel_ask.title pt-BR.json:209) com "Continuar" (export.cancel_ask.keep pt-BR.json:210) e "Cancelar" (app.cancel pt-BR.json:12), e a porcentagem ainda subindo.
3. Toque em "Continuar" (export.cancel_ask.keep pt-BR.json:210). Você deve ver a exportação terminar em "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170).
4. Exporte de novo e aperte Voltar duas vezes. Você deve ver a pergunta abrir e fechar, e a exportação continuar.
5. Exporte de novo, aperte Voltar e toque em "Cancelar" (app.cancel pt-BR.json:12). Você deve ver o editor e "Exportação cancelada. Seu projeto continua igual." (app.export_cancelled pt-BR.json:33).

Resultado: não confirmado

#### 17. A marca de não salvo (parte 27 M1)

1. Faça uma mudança no editor. Você deve ver "Salvo" (editor.saved pt-BR.json:135) com o visto verde (com o celular em pé, só o visto).
2. Só se um salvamento falhar algum dia, olhe a barra do alto. Você deve ver "Este aparelho não conseguiu salvar a última alteração: {error}" (app.storage_failed pt-BR.json:72) e o selo ficar laranja com um ponto de exclamação e "Não salvo" (editor.not_saved pt-BR.json:136) no rótulo, até uma mudança seguinte salvar.

Resultado: não confirmado

#### 18. Drive e YouTube (partes 24 M2, 25 M1, 25 M3, 26; Drive ou YouTube conectado)

1. Abra um Projeto com um clipe feito em outro aparelho. Você deve ver o clipe mostrar "Vídeo vindo do Drive" (sync.clip_waiting pt-BR.json:780).
2. Espere sincronizar. Você deve ver "Enviando" (sync.short.syncing pt-BR.json:765) e depois "Sincronizado" (sync.state.synced pt-BR.json:759).
3. Na exportação pronta, depois de salvar o Short no celular, toque em "Enviar para o YouTube" (upload.action pt-BR.json:547) e comece o envio. Você deve ver o envio começar.
4. Enquanto envia, toque em "Fechar" (app.close pt-BR.json:20). Você deve ver a tela fechar sem pergunta, e a barra continuar com "Enviando para o YouTube… {percent}%" (upload.progress pt-BR.json:557).
5. Ligue o modo avião. Você deve ver "Você está sem internet. Suas edições estão salvas, enviamos quando a conexão voltar." (error.offline pt-BR.json:166).
6. Feche o Juntu, desligue o modo avião e abra o Juntu de novo. Você deve ver o envio continuar e depois "O YouTube está preparando seu Short…" (upload.processing pt-BR.json:563).
7. Toque em "Fechar" (app.close pt-BR.json:20) na exportação pronta enquanto um envio ainda escreve a cópia. Você deve ver a pergunta "O envio ainda não terminou." (export.unsaved.uploading_title pt-BR.json:202) / "Se fechar agora e o envio falhar, você precisa exportar de novo." (export.unsaved.uploading_body pt-BR.json:203).

Resultado: não confirmado

#### 19. Fileiras de chips (parte 24 M4)

1. Toque em "Música" (editor.tool.music pt-BR.json:139) > "Biblioteca de músicas" (music.from_library pt-BR.json:421). Você deve ver a biblioteca de músicas abrir com as fileiras de chips "Gênero" (music.genre pt-BR.json:424) e "Clima" (music.feel pt-BR.json:397).
2. Olhe a ponta direita da fileira "Gênero" (music.genre pt-BR.json:424), depois de "Todos os gêneros" (music.all_genres pt-BR.json:393), e da fileira "Clima" (music.feel pt-BR.json:397). Você deve ver um chip sumindo aos poucos sob a borda.
3. Feche e abra "Efeitos sonoros" (sfx.title pt-BR.json:500). Você deve ver, depois de "Todos os pacotes" (sfx.all_packs pt-BR.json:489), o mesmo chip sumindo.

Resultado: não confirmado

#### 20. Pergunta do Wi-Fi, espera e retomada (partes 35, 38a, 38c, 38d)

Preparação: APK, Google Drive conectado, "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) ligado, Wi-Fi desligado e dados móveis ligados.

1. Toque em "Adicionar" (app.add pt-BR.json:11) e depois em "Gravar" (capture.open pt-BR.json:633). Você deve ver no alto "Salvar em: Google Drive" (capture.dest.drive pt-BR.json:636).
2. Grave e pare. Você deve ver "Enviar este vídeo ao Google Drive agora? Ele tem {size}, cerca de 60 MB por minuto. Sua resposta vale para esta visita." (capture.up.ask pt-BR.json:752) com "Enviar agora" (capture.up.now pt-BR.json:750) e "Esperar o Wi-Fi" (capture.up.wait pt-BR.json:751).
3. Toque no botão de gravar. Você deve ver a pergunta fechar, o cartão dizer "Aguardando Wi-Fi" (capture.up.wifi pt-BR.json:745), e nenhuma gravação começar.
4. Toque no botão de gravar de novo e depois em "Parar" (capture.stop pt-BR.json:646). Você deve ver uma segunda gravação.
5. Feche a câmera. Você deve ver, embaixo de "Gravar" (capture.open pt-BR.json:633), "# gravações aguardando" (capture.waiting pt-BR.json:709) (o # é o número) enquanto as gravações esperam o Drive (com uma gravação: "# gravação aguardando" (capture.waiting pt-BR.json:709) (o # é o número)).
6. Dentro de uma hora, com o Juntu aberto, ligue o Wi-Fi. Você deve ver os cartões irem para "Enviando {percent}%" (capture.up.sending pt-BR.json:742) e depois "No Drive" (capture.up.in_drive pt-BR.json:744) sem toque, os vídeos no Google Drive em Juntu/Captures, e a contagem embaixo de "Gravar" (capture.open pt-BR.json:633) sumir.
7. Grave outro vídeo no Wi-Fi. Você deve ver que não há pergunta, e o cartão ir para "No Drive" (capture.up.in_drive pt-BR.json:744) sozinho.
8. De volta aos dados móveis, grave de novo e toque em "Enviar agora" (capture.up.now pt-BR.json:750) na pergunta. Você deve ver a pergunta fechar e o cartão ir para "Enviando {percent}%" (capture.up.sending pt-BR.json:742) e "No Drive" (capture.up.in_drive pt-BR.json:744) sem segundo toque, nunca "Aguardando Wi-Fi" (capture.up.wifi pt-BR.json:745).
9. Pense em todas as telas usadas acima. Você não deve ter visto, em lugar nenhum do Redmi, "Enviar depois" (sync.later pt-BR.json:755) ou "Aguardando: toque em Enviar agora no Wi-Fi" (capture.up.wifi_tap pt-BR.json:746).

Resultado: não confirmado

#### 21. A barra de envio (parte 38b; Chrome ou o APK, Google Drive conectado; um Projeto com um clipe)

1. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175).
2. Com "Google Drive" (export.dest.drive pt-BR.json:177) ligado, toque em "Exportar" (export.action pt-BR.json:168). Você deve ver o Short sendo feito e depois a exportação pronta com "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
3. Toque em "Fechar" (app.close pt-BR.json:20) na exportação pronta. Você deve ver a barra do Drive ficar embaixo.
4. Toque no "Cancelar" (app.cancel pt-BR.json:12) dela. Você deve ver "Cancelar o envio?" (upload.cancel_ask.title pt-BR.json:574) e "A cópia guardada para o envio será apagada e você precisará exportar de novo." (upload.cancel_ask.body pt-BR.json:575) com "Voltar" (export.unsaved.keep pt-BR.json:200) e "Cancelar envio" (upload.cancel_ask.stop pt-BR.json:576).
5. Toque em "Voltar" (export.unsaved.keep pt-BR.json:200). Você deve ver o envio continuar.
6. Só se a barra disser algum dia "O envio parou. Seu Short está seguro no Juntu. Tente de novo." (upload.failed pt-BR.json:565), olhe os botões dela. Você deve ver "Tentar de novo" (upload.retry pt-BR.json:570), "Descartar" (export.unsaved.discard pt-BR.json:201) e "Fechar" (app.close pt-BR.json:20).
7. Só nesse caso, toque em "Descartar" (export.unsaved.discard pt-BR.json:201). Você deve ver "Apagar a cópia guardada?" (upload.discard_ask.title pt-BR.json:571) / "Você precisará exportar de novo." (upload.discard_ask.body pt-BR.json:572) com "Voltar" (export.unsaved.keep pt-BR.json:200) e "Apagar" (upload.discard_ask.delete pt-BR.json:573). ("Fechar" (app.close pt-BR.json:20) nessa barra esconde a barra sem pergunta.)
8. Com o YouTube: espere a barra dizer "O YouTube está preparando seu Short…" (upload.processing pt-BR.json:563). Você deve ver "Fechar" (app.close pt-BR.json:20), não "Cancelar" (app.cancel pt-BR.json:12).
9. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver a barra sumir e o Short ficar no canal.

Resultado: não confirmado

#### 22. Armazenamento cheio (parte 38c; APK, Drive desligado)

1. Toque em "Adicionar" (app.add pt-BR.json:11) e depois em "Gravar" (capture.open pt-BR.json:633). Você deve ver no alto "Gravações ficam no Juntu" (capture.dest.device pt-BR.json:637).
2. Grave uma gravação curta e feche a câmera. Você deve ver o botão "Gravar" (capture.open pt-BR.json:633) sem "# gravação aguardando" (capture.waiting pt-BR.json:709) (o # é o número) embaixo.
3. Só se o armazenamento ficar cheio algum dia, toque no botão de gravar. Você deve ver "O Juntu guarda {count, plural, one {# gravação} other {# gravações}} e está cheio (2 GB). Salve ou adicione ao Projeto e remova algumas para gravar mais." (capture.held_full.device pt-BR.json:694) (o # é o número), nunca "{count, plural, one {# gravação aguarda} other {# gravações aguardam}} o envio. Envie ou remova algumas para gravar mais." (capture.held_full pt-BR.json:693) (o # é o número). (A verificação 33 enche de propósito.)

Resultado: não confirmado

#### 23. Exportação só para o Drive que nunca começou (parte 39a; Chrome ou o APK, Google Drive conectado; um Projeto com um clipe)

1. Feche o Juntu por completo e abra de novo (o Drive não guarda o token depois de reabrir). Você deve ver o Juntu abrir de novo (não confirmado: no editor ou no último Projeto).
2. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175).
3. Desligue "Este aparelho" (export.dest.device pt-BR.json:176) e deixe "Google Drive" (export.dest.drive pt-BR.json:177) ligado. Você deve ver "Este aparelho" (export.dest.device pt-BR.json:176) desligado e "Google Drive" (export.dest.drive pt-BR.json:177) ligado.
4. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver o Short sendo feito e talvez uma janela do Google pedindo a conta (tela do Google).
5. Se uma janela do Google abrir, feche sem escolher a conta. Você deve ver o Juntu de novo, com o Short ainda sendo feito (não confirmado).
6. Espere o Short ficar pronto. Você deve ver a exportação pronta mostrar "O Google Drive precisa que você entre de novo." (sync.reconnect pt-BR.json:758).
7. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver "O vídeo exportado ainda não foi salvo." (export.unsaved.title pt-BR.json:198) e "Se fechar agora, você precisa exportar de novo. Seu projeto continua salvo." (export.unsaved.body pt-BR.json:199) com "Voltar" (export.unsaved.keep pt-BR.json:200) e "Descartar" (export.unsaved.discard pt-BR.json:201).
8. Toque em "Voltar" (export.unsaved.keep pt-BR.json:200). Você deve ver a exportação pronta ainda ali.
9. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver a mesma pergunta.
10. Toque em "Descartar" (export.unsaved.discard pt-BR.json:201). Você deve ver a barra embaixo dizer "O envio não começou. Exporte de novo para enviar ao Google Drive." (export.drive.not_started pt-BR.json:186) com "Exportar de novo" (export.drive.export_again pt-BR.json:187) e "Fechar" (app.close pt-BR.json:20).
11. Toque em "Exportar de novo" (export.drive.export_again pt-BR.json:187). Você deve ver a barra sumir e "Salvar em" (export.dest.title pt-BR.json:175) abrir com "Google Drive" (export.dest.drive pt-BR.json:177) ligado.
12. Toque em "Exportar" (export.action pt-BR.json:168) e escolha a conta se a janela do Google pedir. Você deve ver "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) e depois "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180).
13. Nada a fazer aqui: se a janela do Google não abriu no passo 5 (o token ainda valia), a falha não pode ser provocada. Você deve ver então o envio continuar e "Fechar" (app.close pt-BR.json:20) sem pergunta.

Resultado: não confirmado

#### 24. Wi-Fi perdido no meio do envio (parte 39b; Chrome ou o APK, Google Drive conectado, "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) ligado, no Wi-Fi)

1. Toque em "Adicionar" (app.add pt-BR.json:11) e depois em "Gravar" (capture.open pt-BR.json:633). Você deve ver a câmera abrir, com "Salvar em: Google Drive" (capture.dest.drive pt-BR.json:636) no alto.
2. Grave um vídeo de um minuto ou mais e pare. Você deve ver que não há pergunta e o cartão novo diz "Enviando {percent}%" (capture.up.sending pt-BR.json:742).
3. Enquanto estiver abaixo de uns 50%, desligue o Wi-Fi (dados móveis ligados). Você deve ver o cartão parar e dizer "Aguardando Wi-Fi" (capture.up.wifi pt-BR.json:745) dentro de um pedaço, e a porcentagem não mudar.
4. Ligue o Wi-Fi de novo. Você deve ver o cartão continuar mais ou menos de onde parou (não do 0%) e depois "No Drive" (capture.up.in_drive pt-BR.json:744), sem toque, e um vídeo só (não dois) no Google Drive em Juntu/Captures.
5. Feche a câmera e toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175).
6. Deixe "Google Drive" (export.dest.drive pt-BR.json:177) ligado e toque em "Exportar" (export.action pt-BR.json:168). Você deve ver o Short sendo feito e depois a exportação pronta com "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
7. Enquanto a exportação pronta diz "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179), desligue o Wi-Fi. Você deve ver "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185) com "Enviar agora" (export.drive.upload_now pt-BR.json:184).
8. Ligue o Wi-Fi. Você deve ver o envio continuar e depois "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180).
9. Com o Wi-Fi desligado desde o começo, grave e responda a pergunta com "Enviar agora" (capture.up.now pt-BR.json:750). Você deve ver o envio pelos dados móveis até "No Drive" (capture.up.in_drive pt-BR.json:744) sem parar.

Resultado: não confirmado

#### 25. Uma exportação esperando o Drive some ao Fechar; a pergunta de descartar (parte 39c)

Preparação: Chrome ou o APK, Google Drive conectado, "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) ligado, nos dados móveis com o Wi-Fi desligado; um Projeto com um clipe.

1. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175).
2. Deixe "Google Drive" (export.dest.drive pt-BR.json:177) ligado e toque em "Exportar" (export.action pt-BR.json:168). Você deve ver o Short sendo feito e depois a exportação pronta perguntando "Enviar {size} para o Google Drive agora? Se você estiver usando dados móveis, isso usa o seu plano." (export.drive.ask pt-BR.json:183).
3. Toque em "Fechar" (app.close pt-BR.json:20) na exportação pronta. Você deve ver a barra embaixo perguntar o mesmo com "Enviar agora" (export.drive.upload_now pt-BR.json:184), "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754), "Descartar" (export.unsaved.discard pt-BR.json:201) e "Fechar" (app.close pt-BR.json:20).
4. Toque em "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754). Você deve ver "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185) com "Enviar agora" (export.drive.upload_now pt-BR.json:184), "Descartar" (export.unsaved.discard pt-BR.json:201) e "Fechar" (app.close pt-BR.json:20).
5. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver a barra sumir sem pergunta e o botão do Drive mostrar a marca de toque.
6. Toque no botão do Drive. Você deve ver a linha "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185).
7. Feche a folha e ligue o Wi-Fi. Você deve ver a barra voltar com "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) e "Cancelar" (app.cancel pt-BR.json:12), e depois "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180).
8. Desligue o Wi-Fi de novo e repita os passos 1 a 4, para aparecer uma barra esperando. Você deve ver "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185) na barra.
9. Toque em "Descartar" (export.unsaved.discard pt-BR.json:201). Você deve ver "Apagar a cópia guardada?" (upload.discard_ask.title pt-BR.json:571) / "Você precisará exportar de novo." (upload.discard_ask.body pt-BR.json:572) com "Voltar" (export.unsaved.keep pt-BR.json:200) e "Apagar" (upload.discard_ask.delete pt-BR.json:573).

Resultado: não confirmado

#### 26. O APK informa o Wi-Fi (parte 39d)

Preparação: o APK, Google Drive conectado, "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) ligado (o padrão). Precisa da depuração do WebView, que continua ligada neste APK de teste.

1. Abra o Juntu no Wi-Fi. Você deve ver o Juntu abrir (não confirmado: no editor ou no último Projeto).
2. Ligue o celular por USB (depuração USB ligada nas opções do desenvolvedor). Você deve ver o celular mostrar que a depuração USB está conectada (não confirmado).
3. Num computador, abra `chrome://inspect`. Você deve ver o Redmi na lista, com o WebView do Juntu embaixo (não confirmado).
4. Clique em inspect embaixo do WebView do Juntu. Você deve ver o DevTools do Chrome abrir no computador para o Juntu (não confirmado).
5. No Console, digite `navigator.connection.type`. Você deve ver `wifi`.
6. Desligue o Wi-Fi com os dados móveis ligados e digite de novo. Você deve ver `cellular` (não `unknown` e não `undefined`).
7. Ainda nos dados móveis, toque no botão do Drive ("Google Drive" (drive.title pt-BR.json:116)). Você deve ver a chave "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) sem linha de ajuda embaixo (nunca "O Juntu não consegue ver se este aparelho está no Wi-Fi. Com isto ligado, os vídeos só vão para o Drive quando você toca em Enviar agora ou Sincronizar agora. Desligue se não usa dados móveis." (sync.wifi_only.help pt-BR.json:779)).
8. Exporte para o Drive nos dados móveis. Você deve ver "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754) oferecido, não "Enviar depois" (sync.later pt-BR.json:755).
9. Abra Configurações > Apps > Juntu > Permissões (nome não confirmado). Você deve ver que não há nada novo ali (a única permissão nova deste APK, VIBRATE, é uma permissão normal que o Android não lista nem pergunta).

Resultado: não confirmado

#### 27. Exportação para o Drive pausada por login ou pela conexão (parte 39e)

Preparação: Chrome ou o APK, Google Drive conectado, "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) ligado, nos dados móveis com o Wi-Fi desligado; um Projeto com um clipe.

1. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175).
2. Deixe "Google Drive" (export.dest.drive pt-BR.json:177) ligado e toque em "Exportar" (export.action pt-BR.json:168). Você deve ver o Short sendo feito e depois a exportação pronta perguntando "Enviar {size} para o Google Drive agora? Se você estiver usando dados móveis, isso usa o seu plano." (export.drive.ask pt-BR.json:183).
3. Toque em "Fechar" (app.close pt-BR.json:20) na exportação pronta. Você deve ver a barra embaixo perguntar o mesmo, com "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754).
4. Toque em "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754) na barra. Você deve ver "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185).
5. Feche o Juntu por completo e abra de novo. Você deve ver o Juntu abrir de novo (não confirmado: com ou sem a barra).
6. Ligue o Wi-Fi. Você deve ver a barra dizer "O Google Drive precisa que você entre de novo." (sync.reconnect pt-BR.json:758) com "Conectar ao Google Drive" (drive.connect pt-BR.json:97), "Descartar" (export.unsaved.discard pt-BR.json:201) e "Fechar" (app.close pt-BR.json:20), nunca "Cancelar" (app.cancel pt-BR.json:12).
7. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver a barra sumir sem pergunta e o botão do Drive mostrar a marca de toque.
8. Toque no botão do Drive. Você deve ver a linha "Seu Short está esperando você entrar no Google Drive. Toque para entrar." (export.drive.row_signin pt-BR.json:188).
9. Toque nessa linha. Você deve ver a janela do Google pedir a conta (tela do Google).
10. Escolha a conta. Você deve ver a barra voltar com "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) e "Cancelar" (app.cancel pt-BR.json:12), e depois "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180).
11. Pense nesta verificação inteira. "O envio do seu Short parou. Toque para continuar de onde parou." (export.drive.row_stopped pt-BR.json:189) só aparece depois de seis falhas seguidas e não dá para provocar de propósito. Você não deve ter visto esse texto em nenhum momento.

Resultado: não confirmado

#### 28. A frase de sem internet segue a regra de Wi-Fi do envio (partes 39e a 39g)

Preparação: Chrome ou o APK, Google Drive conectado, no Wi-Fi; na folha do Drive deixe "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) ligado; um Projeto com um clipe.

1. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175).
2. Deixe "Google Drive" (export.dest.drive pt-BR.json:177) ligado e toque em "Exportar" (export.action pt-BR.json:168). Você deve ver o Short sendo feito e depois a exportação pronta com "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
3. Toque em "Fechar" (app.close pt-BR.json:20) na exportação pronta. Você deve ver a exportação pronta fechar e a barra embaixo dizer "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
4. Enquanto a barra diz "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179), ligue o modo avião. Você deve ver "Você está sem internet. Suas edições estão salvas, enviamos quando o Wi-Fi voltar." (error.offline_wifi pt-BR.json:167) com "Descartar" (export.unsaved.discard pt-BR.json:201) e "Fechar" (app.close pt-BR.json:20).
5. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver a barra sumir.
6. Toque no botão do Drive. Você deve ver a linha "Seu Short será enviado ao Google Drive quando o Wi-Fi voltar." (export.drive.row_offline_wifi pt-BR.json:191), que não é um botão.
7. Feche a folha e desligue o modo avião com o Wi-Fi ligado. Você deve ver a barra voltar enviando e depois "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180).
8. Agora um envio tocado: desligue o Wi-Fi com os dados móveis ligados. Você deve ver o celular nos dados móveis, sem Wi-Fi (não confirmado).
9. Exporte do mesmo jeito (passos 1 a 3). Você deve ver na barra "Enviar {size} para o Google Drive agora? Se você estiver usando dados móveis, isso usa o seu plano." (export.drive.ask pt-BR.json:183).
10. Na barra, toque em "Enviar agora" (export.drive.upload_now pt-BR.json:184). Você deve ver "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) na barra.
11. Enquanto diz "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179), ligue o modo avião. Você deve ver "Você está sem internet. Suas edições estão salvas, enviamos quando a conexão voltar." (error.offline pt-BR.json:166).
12. Toque em "Fechar" (app.close pt-BR.json:20) e depois no botão do Drive. Você deve ver a linha da folha do Drive "Seu Short será enviado ao Google Drive quando a conexão voltar." (export.drive.row_offline pt-BR.json:190).
13. Feche a folha e desligue o modo avião (dados móveis). Você deve ver o envio continuar e terminar com "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180) sem Wi-Fi.
14. Desligue "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) e faça os passos 1 a 6 de novo. Você deve ver os dois textos sempre como "Você está sem internet. Suas edições estão salvas, enviamos quando a conexão voltar." (error.offline pt-BR.json:166) e "Seu Short será enviado ao Google Drive quando a conexão voltar." (export.drive.row_offline pt-BR.json:190).
15. Pense no passo 4. Se ali a barra disse "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185), o celular informou o modo avião como uma rede conhecida que não é Wi-Fi antes de o envio perceber que estava sem internet (o problema baixo da parte 39g); anote. Você deve ter visto, no caso normal, o texto do passo 4 e não este.

Resultado: não confirmado

#### 29. Uma exportação nova pergunta antes de substituir um Short anterior (parte 40a)

Preparação: Chrome ou o APK, Google Drive conectado, "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) ligado, nos dados móveis com o Wi-Fi desligado; um Projeto com um clipe.

1. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175).
2. Deixe "Google Drive" (export.dest.drive pt-BR.json:177) ligado e toque em "Exportar" (export.action pt-BR.json:168). Você deve ver o Short sendo feito e depois a exportação pronta perguntando "Enviar {size} para o Google Drive agora? Se você estiver usando dados móveis, isso usa o seu plano." (export.drive.ask pt-BR.json:183).
3. Toque em "Fechar" (app.close pt-BR.json:20) na exportação pronta. Você deve ver a barra embaixo perguntar o mesmo, com "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754).
4. Toque em "Esperar pelo Wi-Fi" (sync.wait_wifi pt-BR.json:754) na barra. Você deve ver "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185).
5. Toque em "Fechar" (app.close pt-BR.json:20) na barra. Você deve ver a barra sumir sem pergunta.
6. Toque em "Exportar" (export.action pt-BR.json:168) de novo e, com "Google Drive" (export.dest.drive pt-BR.json:177) ligado, em "Exportar" (export.action pt-BR.json:168) em "Salvar em" (export.dest.title pt-BR.json:175). Você deve ver "Um Short anterior ainda não chegou ao Google Drive." (export.drive.replace.title pt-BR.json:194) e "Exportar este agora apaga o anterior." (export.drive.replace.body pt-BR.json:195) com "Enviar o anterior primeiro" (export.drive.replace.send_first pt-BR.json:196) e "Apagar o anterior" (export.drive.replace.delete pt-BR.json:197), e nenhuma exportação em andamento.
7. Toque em "Enviar o anterior primeiro" (export.drive.replace.send_first pt-BR.json:196). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175) fechar e a folha do Google Drive ("Google Drive" (drive.title pt-BR.json:116)) abrir com a linha "Seu Short está esperando para ser enviado. Toque para enviar agora." (export.drive.waiting pt-BR.json:185).
8. Feche a folha, toque em "Exportar" (export.action pt-BR.json:168), em "Exportar" (export.action pt-BR.json:168) de novo e, na pergunta, aperte Voltar do celular. Você deve ver a mesma folha com essa linha.
9. Aperte Voltar de novo. Você deve ver a folha fechar e o Juntu continuar aberto.
10. Toque em "Exportar" (export.action pt-BR.json:168), em "Exportar" (export.action pt-BR.json:168) e depois em "Apagar o anterior" (export.drive.replace.delete pt-BR.json:197). Você deve ver o Short novo sendo feito e depois a exportação pronta perguntando "Enviar {size} para o Google Drive agora? Se você estiver usando dados móveis, isso usa o seu plano." (export.drive.ask pt-BR.json:183) para o Short novo.
11. Toque em "Fechar" (app.close pt-BR.json:20), toque em "Exportar" (export.action pt-BR.json:168), desligue "Google Drive" (export.dest.drive pt-BR.json:177) em "Salvar em" (export.dest.title pt-BR.json:175) e toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Exportar" (export.action pt-BR.json:168) sem nenhuma pergunta.

Resultado: não confirmado

#### 30. A barra de pronto e Juntu/Exports (parte 40b; Chrome ou o APK, Google Drive conectado, no Wi-Fi)

1. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175).
2. Deixe "Google Drive" (export.dest.drive pt-BR.json:177) ligado e toque em "Exportar" (export.action pt-BR.json:168). Você deve ver o Short sendo feito e depois a exportação pronta com "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
3. Espere na exportação pronta até o envio terminar. Você deve ver "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180) e "Abrir a pasta Juntu/Exports" (export.drive.open_exports pt-BR.json:181).
4. Toque em "Abrir a pasta Juntu/Exports" (export.drive.open_exports pt-BR.json:181). Você deve ver o Google Drive abrir na pasta Exports dentro de Juntu, com o Short nela.
5. Volte ao Juntu e toque em "Fechar" (app.close pt-BR.json:20). Você deve ver que não há barra do Drive.
6. Exporte de novo (um Short longo). Você deve ver a exportação pronta com "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) andando.
7. Toque em "Fechar" (app.close pt-BR.json:20) na exportação pronta enquanto envia. Você deve ver a exportação pronta fechar e a barra do Drive continuar contando embaixo.
8. Continue editando até o envio terminar. Você deve ver uma barra com "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180), "Abrir a pasta Juntu/Exports" (export.drive.open_exports pt-BR.json:181) e "Fechar" (app.close pt-BR.json:20).
9. Feche o Juntu (deslize para fora) e abra de novo. Você deve ver a mesma barra mais uma vez.
10. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver a barra sumir.
11. Feche e abra o Juntu de novo. Você deve ver que não há barra.
12. Na folha do Google Drive ("Google Drive" (drive.title pt-BR.json:116)), toque em "Abrir a pasta Juntu" (drive.open_folder pt-BR.json:118). Você deve ver a própria pasta Juntu abrir.

Resultado: não confirmado

#### 31. Fechar com as duas chaves ligadas (parte 40c; Chrome ou o APK, Google Drive conectado, no Wi-Fi; um clipe longo o bastante para o envio levar alguns segundos)

1. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175).
2. Ligue "Este aparelho" (export.dest.device pt-BR.json:176) e "Google Drive" (export.dest.drive pt-BR.json:177). Você deve ver as duas chaves ligadas.
3. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver o Short sendo feito e depois a exportação pronta com "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
4. Enquanto mostra "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179), sem tocar em "Salvar no celular" (export.save_to_phone pt-BR.json:174) (APK) ou "Baixar" (app.download pt-BR.json:28) (Chrome), toque em "Fechar" (app.close pt-BR.json:20). Você deve ver "O vídeo exportado ainda não foi salvo." (export.unsaved.title pt-BR.json:198) e "O Short ainda vai para o Google Drive, mas não foi salvo neste aparelho." (export.unsaved.device_drive_body pt-BR.json:205) com "Voltar" (export.unsaved.keep pt-BR.json:200) e "Fechar e manter o envio" (export.unsaved.close_keep_drive pt-BR.json:208).
5. Toque em "Voltar" (export.unsaved.keep pt-BR.json:200). Você deve ver a exportação pronta ainda ali, com o envio continuando.
6. Toque em "Fechar" (app.close pt-BR.json:20) e depois em "Fechar e manter o envio" (export.unsaved.close_keep_drive pt-BR.json:208). Você deve ver a exportação pronta fechar e a barra continuar com "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) e depois "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180).
7. Exporte de novo do mesmo jeito e espere na exportação pronta até aparecer "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180). Você deve ver o envio terminar na exportação pronta.
8. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver "O vídeo ainda não foi salvo neste aparelho." (export.unsaved.device_title pt-BR.json:204) e "O Short já está no Google Drive, mas não foi salvo neste aparelho." (export.unsaved.device_drive_done_body pt-BR.json:207) com "Voltar" (export.unsaved.keep pt-BR.json:200) e "Fechar" (app.close pt-BR.json:20).
9. Toque em "Voltar" (export.unsaved.keep pt-BR.json:200) e depois em "Salvar no celular" (export.save_to_phone pt-BR.json:174) (ou "Baixar" (app.download pt-BR.json:28)). Você deve ver o Short salvo.
10. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver a exportação pronta fechar sem pergunta.
11. Exporte mais uma vez com "Este aparelho" (export.dest.device pt-BR.json:176) desligado (só Google Drive) e, com o envio andando, toque em "Fechar" (app.close pt-BR.json:20). Você deve ver "Fechar" (app.close pt-BR.json:20) sem nenhuma pergunta.
12. Só se o Drive da conta do Google estiver cheio de verdade: a barra diz "Seu Google Drive está cheio. Seus projetos estão seguros aqui; libere espaço no Drive para sincronizar de novo." (sync.drive_full pt-BR.json:757). Toque em "Fechar" (app.close pt-BR.json:20) na barra e abra a folha do Google Drive ("Google Drive" (drive.title pt-BR.json:116)). Você deve ver a linha "O Google Drive está cheio. Libere espaço no Drive e toque para tentar de novo." (export.drive.row_drive_full pt-BR.json:193); depois de liberar espaço no Drive, um toque nela envia o Short.
13. Pense nesta verificação inteira. "O envio para o Google Drive não começou. Tente de novo." (export.drive.failed_retry pt-BR.json:192) não dá para provocar à mão. Você não deve ter visto esse texto.

Resultado: não confirmado

#### 32. Nenhuma barra por cima de uma folha (parte 40d; Chrome ou o APK, Google Drive conectado, no Wi-Fi)

1. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver "Salvar em" (export.dest.title pt-BR.json:175).
2. Desligue "Este aparelho" (export.dest.device pt-BR.json:176) e deixe "Google Drive" (export.dest.drive pt-BR.json:177) ligado. Você deve ver "Este aparelho" (export.dest.device pt-BR.json:176) desligado e "Google Drive" (export.dest.drive pt-BR.json:177) ligado.
3. Toque em "Exportar" (export.action pt-BR.json:168). Você deve ver o Short sendo feito e depois a exportação pronta com "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179).
4. Toque em "Fechar" (app.close pt-BR.json:20) enquanto "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) anda. Você deve ver a barra com essa linha e "Cancelar" (app.cancel pt-BR.json:12).
5. Toque em "Exportar" (export.action pt-BR.json:168) no editor. Você deve ver "Salvar em" (export.dest.title pt-BR.json:175) sem barra por cima, e o botão "Exportar" (export.action pt-BR.json:168) dela inteiro embaixo.
6. Toque nesse "Exportar" (export.action pt-BR.json:168). Você deve ver "Um Short anterior ainda não chegou ao Google Drive." (export.drive.replace.title pt-BR.json:194) com "Enviar o anterior primeiro" (export.drive.replace.send_first pt-BR.json:196).
7. Toque em "Enviar o anterior primeiro" (export.drive.replace.send_first pt-BR.json:196). Você deve ver a folha do Google Drive ("Google Drive" (drive.title pt-BR.json:116)) com a linha "Enviando para o Google Drive… {percent}%" (export.drive.progress pt-BR.json:179) e nenhuma barra por cima.
8. Feche a folha. Você deve ver a barra de volta, ainda contando, e quando terminar "Salvo no Google Drive, na pasta Juntu/Exports." (export.drive.done pt-BR.json:180) com "Abrir a pasta Juntu/Exports" (export.drive.open_exports pt-BR.json:181) e "Fechar" (app.close pt-BR.json:20).
9. Toque num clipe e abra "Volume" (editor.tool.volume pt-BR.json:148). Você deve ver que não há barra enquanto o painel está aberto.
10. Feche o painel. Você deve ver a barra de volta.

Resultado: não confirmado

#### 33. O limite de 2 GB (parte 41a, tamanhos como na parte 45b; Chrome ou o APK, cerca de 1,9 GB de gravações guardadas no Juntu, Google Drive desligado ou nada esperando)

1. Abra a câmera ("Adicionar" (app.add pt-BR.json:11) e depois "Gravar" (capture.open pt-BR.json:633)). Você deve ver a imagem ao vivo e o chip "Duração: {value}" (capture.limit pt-BR.json:655).
2. Mude "Duração: {value}" (capture.limit pt-BR.json:655) para "Sem limite" (capture.no_limit pt-BR.json:657). Você deve ver o chip dizer Duração: Sem limite, e a linha "{used} de {cap} usados, cerca de {left} restantes" (capture.cap pt-BR.json:665), lida por exemplo como 1,9 GB de 2 GB usados, com vírgula.
3. Toque em "Gravar" (capture.record pt-BR.json:645). Você deve ver a gravação começar e a linha contar para baixo.
4. Continue gravando até {left} chegar a 0:00. Você deve ver a gravação parar sozinha, "Parou porque o Juntu está cheio (2 GB). A gravação ficou no Juntu." (capture.stopped_cap pt-BR.json:686), e um cartão novo que toca até o fim.
5. Toque em "Gravar" (capture.record pt-BR.json:645) de novo. Você deve ver "O Juntu guarda {count, plural, one {# gravação} other {# gravações}} e está cheio (2 GB). Salve ou adicione ao Projeto e remova algumas para gravar mais." (capture.held_full.device pt-BR.json:694) (o # é o número) com a linha em cerca de 0:00 restantes ("{used} de {cap} usados, cerca de {left} restantes" (capture.cap pt-BR.json:665) com {left} = 0:00).
6. Remova uma gravação pela lixeira e "Remover" (capture.remove pt-BR.json:679). Você deve ver a linha mostrar minutos de novo.
7. Toque em "Gravar" (capture.record pt-BR.json:645). Você deve ver a gravação começar, e nunca "está cheio" (de "O Juntu guarda {count, plural, one {# gravação} other {# gravações}} e está cheio (2 GB). Salve ou adicione ao Projeto e remova algumas para gravar mais." (capture.held_full.device pt-BR.json:694) (o # é o número)) enquanto a linha mostra minutos.

Resultado: não confirmado

#### 34. Uma segunda faixa de música (partes 41b, 41e; um Short de cerca de 0:14 com um clipe)

1. Toque em "Música" (editor.tool.music pt-BR.json:139), "Biblioteca de músicas" (music.from_library pt-BR.json:421), escolha uma música mais longa que o Short e depois "Adicionar ao Projeto" (music.save pt-BR.json:456). Você deve ver ""{title}" adicionada. O crédito foi salvo junto." (music.added pt-BR.json:390) e a faixa desde 0:00.
2. Leve a linha para mais ou menos 0:05 e adicione uma segunda música da biblioteca do mesmo jeito. Você deve ver ""{title}" adicionada, com o crédito. A música anterior foi cortada na linha. Desfazer volta como estava." (music.added_cut pt-BR.json:391) com "Desfazer" (editor.tool.undo pt-BR.json:147) no aviso, a primeira faixa terminando em 0:05 e a nova começando ali.
3. Toque desde o começo. Você deve ouvir a segunda música a partir de 0:05 (e, depois de exportar, ela está no vídeo).
4. Toque em "Desfazer" (editor.tool.undo pt-BR.json:147). Você deve ver a segunda faixa sumir e a primeira inteira de novo.
5. Adicione de novo (linha em 0:05), depois leve a linha para mais ou menos 0:02 e adicione um MP3 com "MP3 dos Arquivos" (music.from_files pt-BR.json:419). Você deve ver "A música anterior foi cortada na linha. Desfazer volta como estava." (music.cut pt-BR.json:396) com "Desfazer" (editor.tool.undo pt-BR.json:147).
6. Ponha a linha em 0:00 e adicione uma terceira música da biblioteca. Você deve ver "Já tem música da linha até o fim do Short. Mova a linha para onde a nova música deve começar." (music.covered pt-BR.json:395) e nenhuma faixa nova.
7. Ainda em 0:00, adicione uma música pela Galeria ("Adicionar" (app.add pt-BR.json:11), a aba "Biblioteca" (app.library pt-BR.json:45), a música, "Adicionar # clipe" (gallery.add pt-BR.json:217) (o # é o número)). Você deve ver o mesmo "Já tem música da linha até o fim do Short. Mova a linha para onde a nova música deve começar." (music.covered pt-BR.json:395) e nenhuma faixa nova.
8. Com 8bit Dungeon Level (3:37) sozinha desde 0:00, ponha a linha em 0:05 e adicione outra música da biblioteca. Você deve ver "Seu Short chegou a 3:00. Encurte um clipe para adicionar mais." (app.full pt-BR.json:38), nunca "adicionada" (de ""{title}" adicionada. O crédito foi salvo junto." (music.added pt-BR.json:390)), e nenhuma faixa nova.

Resultado: não confirmado

#### 35. Celular cheio durante uma gravação (partes 41c, 41d, 41f; Chrome ou o APK, cerca de 200 a 300 MB livres, Google Drive desligado, poucas gravações guardadas)

1. Abra a câmera e mude "Duração: {value}" (capture.limit pt-BR.json:655) para "Sem limite" (capture.no_limit pt-BR.json:657). Você deve ver "{used} de {cap} usados, cerca de {left} até este aparelho ficar cheio" (capture.cap_device pt-BR.json:666).
2. Toque em "Gravar" (capture.record pt-BR.json:645). Você deve ver a gravação começar, nunca "Não há espaço suficiente neste aparelho para gravar." (capture.no_space pt-BR.json:695) enquanto a linha mostra minutos.
3. Deixe gravando (ou encha o celular com um download grande em outro app). Você deve ver a linha contar para baixo, e a gravação parar sozinha com "Parou porque este aparelho está quase cheio. A gravação ficou no Juntu." (capture.stopped_space pt-BR.json:685), nunca "A gravação parou por um erro. O que foi gravado ficou no Juntu." (capture.stopped_error pt-BR.json:687), e um cartão novo com mais ou menos a duração gravada.
4. Toque em "Adicionar ao Projeto" (capture.add_project pt-BR.json:710) nesse cartão. Você deve ver "Adicionado ao Projeto." (capture.added pt-BR.json:712).
5. Feche a câmera e toque o Short. Você deve ver a gravação tocar até o fim.
6. Abra a câmera e toque em "Gravar" (capture.record pt-BR.json:645) de novo. Você deve ver "Não há espaço suficiente neste aparelho para gravar." (capture.no_space pt-BR.json:695) com a linha em {left} = 0:00 ("{used} de {cap} usados, cerca de {left} até este aparelho ficar cheio" (capture.cap_device pt-BR.json:666)) e nenhum cartão novo.
7. Libere um pouco de espaço e depois feche e abra a câmera. Você deve ver minutos na linha de novo.
8. Toque em "Gravar" (capture.record pt-BR.json:645). Você deve ver a gravação começar.
9. Só se uma gravação parar algum dia com "A gravação parou por um erro. O que foi gravado ficou no Juntu." (capture.stopped_error pt-BR.json:687), toque o cartão dela. Você deve ver o cartão ali, tocando até onde parou. "A gravação parou por um erro. Nada ficou no Juntu." (capture.error_nothing pt-BR.json:696) só aparece sem cartão novo.

Resultado: não confirmado

#### 36. Um salvamento que falha num celular quase cheio (revisão 25 L3, problema baixo aceito 73)

1. Com o celular quase cheio da verificação 35, salve um Short maior que o espaço livre na exportação pronta ("Salvar no celular" (export.save_to_phone pt-BR.json:174)), ou uma gravação pelo cartão dela. Você deve ver o salvamento começar (num cartão, "Preparando" (capture.preparing pt-BR.json:715)) e depois falhar (num cartão "Não funcionou. Tente de novo." (capture.failed pt-BR.json:697); na exportação pronta a linha de erro, problema baixo aceito 27) e nenhum item novo na Galeria.
2. Veja o espaço livre em Configurações > Apps > Juntu > Armazenamento e em Configurações > Armazenamento (nome não confirmado). Você deve ver o número do armazenamento do Juntu e o espaço livre do celular; o espaço livre pode parecer menor que o esperado, porque o arquivo meio escrito pode esconder o espaço dele por cerca de uma semana (o Android remove sozinho os itens pendentes) (não confirmado).
3. Libere mais espaço do que o Short precisa antes de tentar de novo, e anote o que os números mostram. Você deve ver o espaço livre em Configurações > Armazenamento (nome não confirmado) crescer o que você liberou.

Resultado: não confirmado

#### 37. Uma gravação cortada ao fechar o app é recuperada (parte 42a, com a proteção de início da 44a)

1. Abra "Gravar" (capture.open pt-BR.json:633). Você deve ver a imagem ao vivo.
2. Toque em "Gravar" (capture.record pt-BR.json:645) e grave uns 30 segundos. Você deve ver o tempo contar até mais ou menos 0:30.
3. Sem "Parar" (capture.stop pt-BR.json:646), deslize o Juntu para fora dos Recentes. Você deve ver o Juntu fora dos Recentes.
4. Abra o Juntu de novo. Você deve ver, embaixo no editor, "Uma gravação interrompida foi recuperada até o último segundo salvo." (capture.cutoff_kept pt-BR.json:688) com "Fechar" (app.close pt-BR.json:20).
5. Toque em "Fechar" (app.close pt-BR.json:20). Você deve ver a mensagem sumir.
6. Abra "Gravar" (capture.open pt-BR.json:633). Você deve ver um cartão novo "Gravação {n}" (capture.take.title pt-BR.json:673) com imagem e uma duração no máximo alguns segundos menor que 30 s, e ele toca.
7. Feche e abra o Juntu de novo. Você deve ver que não há mensagem.
8. Abra "Gravar" (capture.open pt-BR.json:633), toque em "Gravar" (capture.record pt-BR.json:645) e deslize o Juntu para fora em até 2 segundos. Você deve ver o Juntu fora dos Recentes.
9. Abra o Juntu de novo (o próximo início). Você deve ver "Uma gravação interrompida não pôde ser recuperada." (capture.cutoff_lost pt-BR.json:689) e nenhum cartão novo.
10. Abra "Gravar" (capture.open pt-BR.json:633), toque em "Gravar" (capture.record pt-BR.json:645) e logo em "Fechar" (capture.close pt-BR.json:635) (ou Voltar). Você deve ver a câmera fechar.
11. Deslize o Juntu para fora e abra. Você deve ver que não há "não pôde ser recuperada" (de "Uma gravação interrompida não pôde ser recuperada." (capture.cutoff_lost pt-BR.json:689)) (parte 44a).

Resultado: não confirmado

#### 38. Voltar durante uma gravação (parte 42b; o APK, depois Chrome; navegação por gestos)

1. Abra "Gravar" (capture.open pt-BR.json:633). Você deve ver a imagem ao vivo.
2. Toque em "Gravar" (capture.record pt-BR.json:645). Você deve ver a gravação começar e o tempo contar.
3. Depois de uns 10 s, deslize Voltar a partir da borda da tela. Você deve ver "Parar a gravação?" (capture.stop_ask.title pt-BR.json:690) com "Continuar gravando" (capture.stop_ask.keep pt-BR.json:691) e "Parar" (capture.stop_ask.stop pt-BR.json:692), o tempo ainda contando atrás e a câmera ainda aberta.
4. Toque em "Continuar gravando" (capture.stop_ask.keep pt-BR.json:691). Você deve ver a pergunta fechar e o tempo ainda contar.
5. Deslize Voltar duas vezes. Você deve ver a pergunta abrir, depois fechar, e a gravação continuar.
6. Deslize Voltar e toque fora da pergunta. Você deve ver a pergunta fechar e a gravação continuar.
7. Deslize Voltar e toque em "Parar" (capture.stop_ask.stop pt-BR.json:692). Você deve ver a gravação parar, a câmera continuar aberta e um cartão novo "Gravação {n}" (capture.take.title pt-BR.json:673).
8. Sem gravação em andamento, aperte Voltar. Você deve ver Voltar fechar a tela de gravação como antes.

Resultado: não confirmado

#### 39. Muitas gravações guardadas abrem rápido (parte 43a; Drive desligado)

1. Grave quatro gravações de uns 5 minutos cada com "Gravar" (capture.record pt-BR.json:645) e "Parar" (capture.stop pt-BR.json:646), e guarde todas (cerca de 1,2 GB). Você deve ver quatro cartões "Gravação {n}" (capture.take.title pt-BR.json:673).
2. Deslize o Juntu para fora e abra de novo. Você deve ver o editor abrir tão rápido quanto sem gravações guardadas, sem recarregar e sem tela em branco.
3. Abra "Gravar" (capture.open pt-BR.json:633). Você deve ver os quatro cartões "Gravação {n}" (capture.take.title pt-BR.json:673) e a linha "{used} de {cap} usados, cerca de {left} até este aparelho ficar cheio" (capture.cap_device pt-BR.json:666) na hora.
4. Toque em "Gravar" (capture.record pt-BR.json:645) e fale logo. Você deve ver o relógio começar em cerca de um segundo, e as primeiras palavras ditas estão na gravação.
5. Toque em "Parar" (capture.stop pt-BR.json:646). Você deve ver o cartão novo na hora.
6. Exporte um Short, toque em "Enviar para o YouTube" (upload.action pt-BR.json:547), comece o envio e deslize o Juntu para fora antes de a barra de progresso andar. Você deve ver o Juntu fora dos Recentes.
7. Abra o Juntu de novo. Você deve ver que não há nada novo na tela, e o número do armazenamento do Juntu (Configurações > Apps > Juntu > Armazenamento, nome não confirmado) de volta ao que era antes dessa exportação.

Resultado: não confirmado

#### 40. Uma gravação recuperada vai para o Drive pelas chaves com que foi gravada (partes 43b, 43c)

Preparação: o APK, Google Drive conectado, na folha do Google Drive do editor "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778) desligado, no Wi-Fi.

Parte (1):

1. Abra "Gravar" (capture.open pt-BR.json:633). Você deve ver a imagem ao vivo e a pílula no alto.
2. Toque na pílula. Você deve ver "Onde ficam as gravações" (capture.dest.title pt-BR.json:639) com "Google Drive" (capture.dest.drive_switch pt-BR.json:640) e "No Juntu" (capture.dest.device_switch pt-BR.json:641).
3. Ligue "Google Drive" (capture.dest.drive_switch pt-BR.json:640) e desligue "No Juntu" (capture.dest.device_switch pt-BR.json:641). Você deve ver as duas chaves assim.
4. Toque em "Pronto" (capture.done pt-BR.json:642). Você deve ver a folha fechar e no alto "Salvar em: Google Drive" (capture.dest.drive pt-BR.json:636).
5. Toque em "Gravar" (capture.record pt-BR.json:645) e grave uns 20 segundos. Você deve ver o tempo contar até mais ou menos 0:20.
6. Deslize o Juntu para fora enquanto grava. Você deve ver o Juntu fora dos Recentes.
7. Abra o Juntu. Você deve ver "Uma gravação interrompida foi recuperada até o último segundo salvo." (capture.cutoff_kept pt-BR.json:688).
8. Toque em "Fechar" (app.close pt-BR.json:20) e abra "Gravar" (capture.open pt-BR.json:633). Você deve ver o cartão "Gravação {n}" (capture.take.title pt-BR.json:673) com "No Juntu, {size}" (capture.take.held pt-BR.json:672), "Aguardando envio" (capture.up.tap pt-BR.json:747) e "Enviar agora" (capture.up.now pt-BR.json:750).
9. Abra "Onde ficam as gravações" (capture.dest.title pt-BR.json:639), ligue "No Juntu" (capture.dest.device_switch pt-BR.json:641), desligue "Google Drive" (capture.dest.drive_switch pt-BR.json:640) e toque em "Pronto" (capture.done pt-BR.json:642). Você deve ver o cartão ainda dizer "Aguardando envio" (capture.up.tap pt-BR.json:747).
10. Toque em "Enviar agora" (capture.up.now pt-BR.json:750). Você deve ver o login do Google por um momento no máximo, depois "Enviando {percent}%" (capture.up.sending pt-BR.json:742) e "No Drive" (capture.up.in_drive pt-BR.json:744), e o vídeo em Juntu/Captures no Drive.
11. Deslize o Juntu para fora e abra "Gravar" (capture.open pt-BR.json:633) de novo. Você deve ver que não há segunda cópia no Drive.

Parte (2):

12. Com "No Juntu" (capture.dest.device_switch pt-BR.json:641) ligado e "Google Drive" (capture.dest.drive_switch pt-BR.json:640) desligado, grave e deslize o Juntu para fora enquanto grava. Você deve ver o Juntu fora dos Recentes.
13. Abra o Juntu, toque em "Fechar" (app.close pt-BR.json:20) e abra "Gravar" (capture.open pt-BR.json:633). Você deve ver só "No Juntu, {size}" (capture.take.held pt-BR.json:672) no cartão novo, sem "Aguardando envio" (capture.up.tap pt-BR.json:747) e sem "Enviar agora" (capture.up.now pt-BR.json:750).
14. Ligue "Google Drive" (capture.dest.drive_switch pt-BR.json:640), toque em "Pronto" (capture.done pt-BR.json:642) e em "Fechar" (capture.close pt-BR.json:635), deslize o Juntu para fora e abra "Gravar" (capture.open pt-BR.json:633). Você deve ver ainda só "No Juntu, {size}" (capture.take.held pt-BR.json:672) nesse cartão, e nada novo no Drive.

Parte (3):

15. Com "Google Drive" (capture.dest.drive_switch pt-BR.json:640) ligado e "No Juntu" (capture.dest.device_switch pt-BR.json:641) desligado, comece uma gravação. Você deve ver a gravação começar.
16. Enquanto grava, mude para "No Juntu" (capture.dest.device_switch pt-BR.json:641) ligado e "Google Drive" (capture.dest.drive_switch pt-BR.json:640) desligado, grave mais 15 segundos e deslize o Juntu para fora. Você deve ver o Juntu fora dos Recentes.
17. Abra o Juntu, feche a mensagem e abra "Gravar" (capture.open pt-BR.json:633). Você deve ver o cartão dessa gravação mostrar "No Juntu, {size}" (capture.take.held pt-BR.json:672) e nenhuma linha de envio.

Parte (4):

18. Ligue "Vídeos só no Wi-Fi" (sync.wifi_only pt-BR.json:778), use só dados móveis e repita os passos 1 a 5 da parte (1). Você deve ver, quando a gravação parar, "Enviar este vídeo ao Google Drive agora? Ele tem {size}, cerca de 60 MB por minuto. Sua resposta vale para esta visita." (capture.up.ask pt-BR.json:752).
19. Toque em "Esperar o Wi-Fi" (capture.up.wait pt-BR.json:751). Você deve ver o cartão dizer "Aguardando Wi-Fi" (capture.up.wifi pt-BR.json:745) com "Enviar agora" (capture.up.now pt-BR.json:750).
20. Toque em "Enviar agora" (capture.up.now pt-BR.json:750). Você deve ver o cartão ir para "No Drive" (capture.up.in_drive pt-BR.json:744).

Resultado: não confirmado

#### 41. Uma gravação por vez (parte 44a)

1. Abra "Gravar" (capture.open pt-BR.json:633) com o temporizador desligado e toque duas vezes rápido no "Gravar" (capture.record pt-BR.json:645) redondo. Você deve ver uma gravação começar.
2. Grave uns 10 segundos e toque em "Parar" (capture.stop pt-BR.json:646) uma vez. Você deve ver um cartão novo "Gravação {n}" (capture.take.title pt-BR.json:673).
3. Espere 30 segundos, toque em "Fechar" (capture.close pt-BR.json:635), deslize o Juntu para fora e abra de novo. Você deve ver que não há "Uma gravação interrompida foi recuperada até o último segundo salvo." (capture.cutoff_kept pt-BR.json:688).
4. Abra "Gravar" (capture.open pt-BR.json:633). Você deve ver só aquele cartão novo, e nada mais vai para o Drive além dessa gravação.
5. Toque em "Temporizador: {value}" (capture.timer pt-BR.json:654) até mostrar 3 s, toque em "Gravar" (capture.record pt-BR.json:645) e toque de novo bem quando o 3-2-1 termina. Você deve ver a gravação começar sem novo 3-2-1, o toque seguinte ser "Parar" (capture.stop pt-BR.json:646), e um cartão só.

Resultado: não confirmado

#### 42. Gravação longa: salvar e adicionar (parte 44b; Drive desligado)

1. Abra "Gravar" (capture.open pt-BR.json:633), grave uns 10 minutos (cerca de 600 MB) e pare. Você deve ver um cartão novo "Gravação {n}" (capture.take.title pt-BR.json:673) com "No Juntu, {size}" (capture.take.held pt-BR.json:672).
2. Nesse cartão, toque em "Salvar no celular" (export.save_to_phone pt-BR.json:174). Você deve ver "Preparando" (capture.preparing pt-BR.json:715) por um tempo e depois "Salvou? Remover a cópia do Juntu" (capture.saved_ask pt-BR.json:718), sem recarregar, sem tela em branco e sem o Juntu fechar; o vídeo está na Galeria, Movies/Juntu, e toca até o fim.
3. Toque em "Manter" (capture.keep pt-BR.json:682). Você deve ver "Salvo neste aparelho" (capture.saved pt-BR.json:719).
4. Toque em "Adicionar ao Projeto" (capture.add_project pt-BR.json:710). Você deve ver "Adicionando" (capture.adding pt-BR.json:711) e depois "Adicionado ao Projeto." (capture.added pt-BR.json:712), de novo sem recarregar.
5. Feche a câmera. Você deve ver a gravação como clipe na linha do tempo.
6. Opcional, com o `chrome://inspect` (verificação 26) aberto em Memory durante os passos 2 e 4: olhe o heap. Você deve ver o heap de JavaScript da página ficar bem abaixo do tamanho da gravação nos dois.

Resultado: não confirmado

#### 43. Voltar durante uma narração (partes 44c, 45a; o APK, depois Chrome; navegação por gestos)

1. Abra um Projeto com um clipe, feche qualquer folha, ponha a agulha no começo e toque no microfone vermelho "Gravar" (voice.record pt-BR.json:602). Você deve ver o 3-2-1 começar ("Gravando em {seconds}" (voice.countdown pt-BR.json:587)).
2. Durante "Gravando em {seconds}" (voice.countdown pt-BR.json:587), deslize Voltar. Você deve ver o 3-2-1 sumir, nenhum "Gravando…" (voice.recording pt-BR.json:603), e o Juntu ainda no editor.
3. Toque no microfone de novo e espere "Gravando…" (voice.recording pt-BR.json:603). Você deve ver o Short tocar enquanto grava.
4. Deslize Voltar. Você deve ver "Parar a gravação?" (capture.stop_ask.title pt-BR.json:690) com "Continuar gravando" (capture.stop_ask.keep pt-BR.json:691) e "Parar" (capture.stop_ask.stop pt-BR.json:692), cada um numa linha, o Short ainda tocando e "Gravando…" (voice.recording pt-BR.json:603) ainda no palco atrás.
5. Toque em "Continuar gravando" (capture.stop_ask.keep pt-BR.json:691). Você deve ver a pergunta fechar e a gravação continuar.
6. Deslize Voltar duas vezes. Você deve ver a pergunta abrir, depois fechar, e a gravação continuar.
7. Deslize Voltar e toque fora da pergunta. Você deve ver a pergunta fechar e a gravação continuar.
8. Deslize Voltar e toque em "Parar" (capture.stop_ask.stop pt-BR.json:692). Você deve ver a gravação parar, um clipe de voz novo na faixa de voz com o painel dele aberto, e "Ficou ótimo!" (voice.done pt-BR.json:589).
9. Deslize Voltar. Você deve ver o painel de Voz fechar e o Juntu continuar.

Resultado: não confirmado

#### 44. Tamanhos em Gravar (parte 45b; APK ou Chrome)

1. Com o Google Drive ligado, abra "Gravar" (capture.open pt-BR.json:633) e grave mais ou menos um minuto. Você deve ver um cartão novo quando parar.
2. Olhe embaixo do botão de gravar. Você deve ver "{used} de {cap} usados, cerca de {left} restantes" (capture.cap pt-BR.json:665), com vírgula quando {used} passar de 1 GB (por exemplo 1,2 GB de 2 GB usados), nunca 1.2 GB.
3. Olhe o cartão da gravação. Você deve ver "No Juntu, {size}" (capture.take.held pt-BR.json:672), por exemplo No Juntu, 57 MB.
4. Nos dados móveis, grave de novo e olhe a pergunta depois que a gravação para. Você deve ver "Enviar este vídeo ao Google Drive agora? Ele tem {size}, cerca de 60 MB por minuto. Sua resposta vale para esta visita." (capture.up.ask pt-BR.json:752) com o mesmo {size} do cartão.
5. Toque em "Esperar o Wi-Fi" (capture.up.wait pt-BR.json:751), feche a câmera e abra a folha do Drive. Você deve ver a linha "{count, plural, one {# vídeo está esperando} other {# vídeos estão esperando}} ({size}). Eles sincronizam no Wi-Fi, ou toque em Sincronizar agora." (sync.line.videos_waiting pt-BR.json:771) (o # é o número) com esse mesmo {size}.

Resultado: não confirmado

#### 45. Um salvamento na galeria por vez (parte 45c)

1. Exporte um Short de 2 a 3 minutos ("Exportar" (export.action pt-BR.json:168)). Você deve ver "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170).
2. Toque em "Salvar no celular" (export.save_to_phone pt-BR.json:174), logo em seguida toque nele de novo e toque no ícone da pasta ("Salvar em Arquivos ou Fotos" (export.folder pt-BR.json:171)). Você deve ver o botão ficar cinza e o ícone da pasta apagado enquanto salva, os toques não fazerem nada, depois "Salvo na sua galeria (Movies/Juntu)." (app.saved_gallery pt-BR.json:60) e os dois como antes; o álbum Juntu na Galeria tem uma cópia nova só, sem (1) no nome.
3. Toque em "Salvar no celular" (export.save_to_phone pt-BR.json:174) mais uma vez. Você deve ver uma segunda cópia salva (salvar depois que o primeiro terminou é permitido).
4. Abra "Gravar" (capture.open pt-BR.json:633) e grave ("Gravar" (capture.record pt-BR.json:645), "Parar" (capture.stop pt-BR.json:646)). Você deve ver o cartão novo.
5. Toque duas vezes rápido em "Salvar no celular" (export.save_to_phone pt-BR.json:174) do cartão. Você deve ver "Preparando" (capture.preparing pt-BR.json:715), depois "Salvou? Remover a cópia do Juntu" (capture.saved_ask pt-BR.json:718), e uma cópia nova só da gravação na Galeria.

Resultado: não confirmado

#### 46. Uma adição por vez (parte 45d)

1. Abra um Projeto, depois "Gravar" (capture.open pt-BR.json:633), e grave ("Gravar" (capture.record pt-BR.json:645), "Parar" (capture.stop pt-BR.json:646)). Você deve ver o cartão novo com "Adicionar ao Projeto" (capture.add_project pt-BR.json:710).
2. No cartão, toque duas vezes em "Adicionar ao Projeto" (capture.add_project pt-BR.json:710) o mais rápido que puder. Você deve ver "Adicionando" (capture.adding pt-BR.json:711) por um momento, depois "Adicionado ao Projeto." (capture.added pt-BR.json:712), a marca do cartão "Adicionado ao Projeto" (capture.take.added pt-BR.json:677), e o botão de volta em "Adicionar ao Projeto" (capture.add_project pt-BR.json:710) (não preso em "Adicionando" (capture.adding pt-BR.json:711)).
3. Feche a câmera. Você deve ver a gravação uma vez na linha do tempo e uma vez nas mídias do Projeto, não duas.
4. Abra a câmera de novo e toque em "Adicionar ao Projeto" (capture.add_project pt-BR.json:710) desse cartão mais uma vez. Você deve ver a gravação adicionada de novo (uma adição nova depois que a primeira terminou é permitida).

Resultado: não confirmado

#### 47. A tela fica acesa (D403.10; o APK, depois Chrome)

1. Abra "Gravar" (capture.open pt-BR.json:633). Você deve ver "Mantenha o Juntu aberto durante a gravação." (capture.keep_open pt-BR.json:667).
2. Mude "Duração: {value}" (capture.limit pt-BR.json:655) para "Sem limite" (capture.no_limit pt-BR.json:657). Você deve ver o chip dizer Duração: Sem limite.
3. Toque em "Gravar" (capture.record pt-BR.json:645), deixe o celular de lado e não toque nele por 2 minutos. Você deve ver a tela continuar acesa e o tempo continuar contando.
4. Toque em "Parar" (capture.stop pt-BR.json:646). Você deve ver um cartão novo que toca os 2 minutos inteiros.
5. Só se a tela apagou: anote depois de quanto tempo e acenda a tela de novo. Você deve ver que a gravação parou ("Parou quando a tela desligou. A gravação ficou no Juntu." (capture.stopped_hidden pt-BR.json:684) pode não aparecer, problema baixo aceito 2).

Resultado: não confirmado

#### 48. A pílula em alemão em 360 (revisão 24 L1, problema baixo aceito que estende o 40; verificação no aparelho, sem mudança)

1. Mude o app para alemão: "Idioma" (settings.language pt-BR.json:477) > "Deutsch" (settings.language.de pt-BR.json:480). Você deve ver o menu fechar e a tela em alemão ("Exportieren" (export.action de.json:168) na barra do alto).
2. Abra "Aufnehmen" (capture.open de.json:633), mude "Länge: {value}" (capture.limit de.json:655) para 3 min, grave e toque em "Pause" (capture.pause de.json:649). Você deve ver o estado "Pausiert" (capture.paused de.json:651) com o tempo ao lado (por exemplo 0:12 / 3:00).
3. Olhe a pílula do alto "Aufnahmen bleiben in Juntu" (capture.dest.device de.json:637) (com as duas chaves ligadas: "Speicherort: Google Drive, auch in Juntu" (capture.dest.both de.json:638)) e anote o que vê. Você deve ver a pílula longe do círculo de Fechar ("Schließen" (capture.close de.json:635)) e legível; ela pode quebrar em 5 ou 6 linhas.
4. Pare a gravação, feche a câmera e volte com "Sprache" (settings.language de.json:477) > "Português" (settings.language.pt-BR de.json:481). Você deve ver o menu fechar e a tela em português de novo ("Exportar" (export.action pt-BR.json:168) na barra do alto).

Resultado: não confirmado

#### 49. Para onde os dados do Juntu podem ir (D404.18; este APK desliga o backup)

Este APK tem `android:allowBackup="false"` no `AndroidManifest.xml`. Todas as telas abaixo são do Google ou do MIUI, não texto do Juntu.

1. Abra Configurações > Google > Backup > dados de apps (o backup do Google; nome não confirmado). Você deve ver a lista do Google de dados de apps com backup, sem o Juntu (não confirmado).
2. Abra Configurações > Configurações adicionais > Backup e restauração (o backup do próprio MIUI; nome não confirmado). Você deve ver a tela de backup do MIUI com a lista de apps, sem o Juntu (não confirmado).
3. Abra a transferência de celular para celular do MIUI (Mi Mover, ou Transferência; nome não confirmado) e comece uma transferência para outro celular até a lista de apps e dados, sem enviar. Você deve ver a lista de apps e dados para enviar; o Juntu fora dela quer dizer que a transferência respeita `allowBackup="false"` (não confirmado até este passo ser feito).
4. Anote o que cada lista mostrou. Você deve ver os dados do Juntu em nenhuma delas.

Resultado, backup do Google: não confirmado
Resultado, backup do MIUI: não confirmado
Resultado, a transferência de celular para celular do MIUI respeita allowBackup="false": não confirmado

#### 50. Um aviso e a troca de idioma (parte 45e; FL1 parte 15 M1, sem mudança no app)

1. Toque em "Mais" (app.more pt-BR.json:22). Você deve ver o menu abrir com "Copiar informações para o suporte" (app.system.copy pt-BR.json:23).
2. Toque em "Copiar informações para o suporte" (app.system.copy pt-BR.json:23). Você deve ver "Copiado." (app.copied pt-BR.json:21) embaixo.
3. Enquanto "Copiado." (app.copied pt-BR.json:21) aparece embaixo, toque em "Mais" (app.more pt-BR.json:22) de novo. Você deve ver o aviso sumir quando o menu abre.
4. Toque em "Idioma" (settings.language pt-BR.json:477) > "Deutsch" (settings.language.de pt-BR.json:480). Você deve ver o menu fechar e a tela em alemão ("Exportieren" (export.action de.json:168) na barra do alto).
5. Volte: "Mehr" (app.more de.json:22) > "Sprache" (settings.language de.json:477) > "Português" (settings.language.pt-BR de.json:481). Você deve ver o menu fechar e a tela em português de novo ("Exportar" (export.action pt-BR.json:168) na barra do alto).

Resultado: não confirmado

#### 51. Quadros da prévia depois de arrastar por dois Layouts (D404.33; item conhecido (b))

1. Abra um Projeto cuja linha do tempo tem duas partes "Layout" (editor.tool.layout pt-BR.json:138) seguidas, cada uma com pelo menos duas células com vídeos. Você deve ver as duas partes de Layout seguidas na linha do tempo.
2. Ponha a agulha no segundo Layout. Você deve ver as células do segundo Layout na prévia.
3. Arraste a linha do tempo para a agulha voltar pela junção até o primeiro Layout, e pare alguns segundos antes da junção. Você deve ver a prévia continuar pausada ("Reproduzir" (app.play pt-BR.json:54) no botão de reproduzir), e cada célula do primeiro Layout mostrar o quadro da agulha em até uns 4 segundos.
4. Se uma célula ficar com um quadro antigo por mais de uns 4 segundos, ou nunca mudar até você mexer a agulha de novo, anote quanto tempo levou, ou "nunca". É o item conhecido (b) do build (um Layout que se esconde solta o vídeo auxiliar compartilhado enquanto o quadro do outro Layout ainda carrega). Você não deve ver essa demora se o passo 3 passou.

Resultado: não confirmado

### Linhas feitas antes do JO1, nunca testadas no Redmi (de `docs/handoff/fl1-notes.md`)

Na primeira vez que o painel de uma ferramenta abre neste APK, uma dica pode aparecer acima dele com "OK" (tip.ok pt-BR.json:820) (J-PR-3). Toque em "OK" (tip.ok pt-BR.json:820) e siga.

#### J-ED-4. Velocidade por clipe (FL1 parte 2)

1. Adicione um vídeo de uns 8 s e toque no clipe dele na linha do tempo. Você deve ver o clipe selecionado e a fileira de ferramentas dele.
2. Toque em "Velocidade" (editor.tool.speed pt-BR.json:142). Você deve ver o painel "Velocidade do clipe" (speed.title pt-BR.json:509) com "Mais rápido ou mais lento. O som mantém o tom." (speed.hint pt-BR.json:505), os passos `0,25x` `0,5x` `0,75x` `1x` `1,25x` `1,5x` `2x` `3x` `4x` (`1x` aceso), "Duração na linha do tempo: {len}" (speed.length pt-BR.json:506) mostrando 0:08,0, e "Redefinir" (speed.reset_short pt-BR.json:508) apagado.
3. Toque em `2x`. Você deve ver o clipe na linha do tempo ficar com metade do tamanho e mostrar `2x`, e a linha dizer Duração na linha do tempo: 0:04,0.
4. Toque para reproduzir ("Reproduzir" (app.play pt-BR.json:54)). Você deve ver a prévia tocar duas vezes mais rápido, com as vozes no tom normal.
5. Toque em "Desfazer" (editor.tool.undo pt-BR.json:147) uma vez. Você deve ver só a velocidade desfeita (`1x`, 0:08,0).
6. Toque em `2x` de novo. Você deve ver 0:04,0 de novo.
7. Exporte o Short ("Exportar" (export.action pt-BR.json:168)) e toque o vídeo salvo. Você deve ver um Short com metade da duração, igual à prévia.
8. Toque num clipe de foto na linha do tempo. Você deve ver que não há "Velocidade" (editor.tool.speed pt-BR.json:142) na fileira de ferramentas dele.

Resultado: não confirmado

#### J-ED-6. Reenquadrar (FL1 parte 1)

1. Adicione um vídeo deitado (paisagem) e toque no clipe dele. Você deve ver o clipe selecionado e a fileira de ferramentas dele.
2. Toque em "Reenquadrar" (editor.tool.reframe pt-BR.json:141). Você deve ver o painel "Reenquadrar em 9:16" (reframe.title pt-BR.json:472) com "Horizontal" (reframe.x pt-BR.json:473), "Vertical" (reframe.y pt-BR.json:474) (apagado), "Zoom" (reframe.zoom pt-BR.json:475) em 1,0x, "Encaixar" (reframe.fit_short pt-BR.json:468) e "Redefinir" (reframe.reset_short pt-BR.json:471).
3. Arraste a imagem na prévia para a direita. Você deve ver a prévia seguir o seu dedo e parar na borda da imagem.
4. Mude "Zoom" (reframe.zoom pt-BR.json:475) para 2,0x. Você deve ver a imagem maior e "Vertical" (reframe.y pt-BR.json:474) acender.
5. Ligue "Encaixar" (reframe.fit_short pt-BR.json:468). Você deve ver a imagem deitada inteira, com faixas pretas em cima e embaixo.
6. Toque em "Desfazer" (editor.tool.undo pt-BR.json:147) uma vez. Você deve ver só a última mudança desfeita (a imagem com zoom de novo, sem faixas).
7. Exporte e toque o vídeo salvo. Você deve ver exatamente a janela da prévia no Short exportado.

Resultado: não confirmado

#### J-ED-8. Prévia em tela cheia (FL1 parte 4)

1. Abra um Short com um vídeo, uma legenda e música, e toque em "Tela cheia" (fullscreen.open_short pt-BR.json:215) no canto superior direito da prévia. Você deve ver o vídeo sozinho no preto, do maior tamanho que a tela permite, com a legenda como no editor.
2. Toque no botão redondo de reproduzir. Você deve ver o tempo (por exemplo 0:00 / 0:12) contar e ouvir a música.
3. Espere 3 s sem tocar. Você deve ver os controles sumirem depois de uns 2 s.
4. Toque na imagem. Você deve ver o vídeo pausar e os controles voltarem.
5. Arraste o botão da barra até o meio. Você deve ver a imagem ir para esse ponto.
6. Toque no X (TalkBack: "Sair da tela cheia" (fullscreen.close pt-BR.json:213)). Você deve ver o editor, com a linha na linha do tempo onde você parou.
7. Toque em "Tela cheia" (fullscreen.open_short pt-BR.json:215) de novo e aperte Voltar do celular. Você deve ver a tela cheia fechar e o Juntu continuar aberto.
8. Toque em "Tela cheia" (fullscreen.open_short pt-BR.json:215) mais uma vez e vire o celular de lado. Você deve ver a imagem ocupar a altura, com preto dos lados.

Resultado: não confirmado

#### J-SU-3. Alinhamento da legenda (FL1 parte 3)

1. Adicione um vídeo e toque em "Legenda" (editor.tool.subtitle pt-BR.json:145). Você deve ver o painel de Legenda com o campo de texto.
2. Digite `Juntou tudo hoje no parque com a turma` e toque fora do campo. Você deve ver a legenda no vídeo, em duas linhas.
3. Olhe ao lado de "MAIÚSCULAS" (subtitle.caps pt-BR.json:516). Você deve ver três botões de ícone que o TalkBack lê como "Alinhar à esquerda" (subtitle.align_left pt-BR.json:512), "Centralizar" (subtitle.align_center pt-BR.json:511) e "Alinhar à direita" (subtitle.align_right pt-BR.json:513), com o do meio aceso.
4. Toque em "Fundo" (subtitle.box pt-BR.json:514). Você deve ver uma caixa de fundo em volta do texto.
5. Toque no ícone da direita. Você deve ver as linhas alinhadas à direita, dentro de uma caixa que continua justa ao texto e fica onde estava no vídeo.
6. Toque em "Desfazer" (editor.tool.undo pt-BR.json:147) uma vez. Você deve ver as linhas centralizadas de novo.
7. Toque no ícone da esquerda. Você deve ver as linhas alinhadas à esquerda.
8. Arraste a legenda um pouco para cima. Você deve ver a legenda se mover, com a caixa junto.
9. Escolha a entrada "Deslizar" (subtitle.entry_slide pt-BR.json:528). Você deve ver a legenda entrar deslizando na prévia.
10. Exporte e toque o vídeo salvo. Você deve ver as linhas exatamente como na prévia.

Resultado: não confirmado

#### J-IG-6. Remover da Biblioteca (FL1 parte 6)

Use uma foto de teste: remover uma foto que nenhum Projeto usa apaga a cópia dela no Juntu.

1. Abra "Meu Short" (project.default_name pt-BR.json:464) (ou outro Projeto) com um vídeo e toque no clipe. Você deve ver a fileira de ferramentas dele.
2. Toque em "Layout" (editor.tool.layout pt-BR.json:138). Você deve ver "Estúdio de layout" (layout.studio pt-BR.json:343).
3. Na bandeja do estúdio, toque em "+" (TalkBack: "Adicionar" (app.add pt-BR.json:11)) e escolha uma foto. Você deve ver a foto na bandeja.
4. Feche o estúdio e, se perguntar "Manter este layout?" (layout.keep_q pt-BR.json:322), toque em "Descartar" (layout.discard pt-BR.json:290). Você deve ver o editor com o clipe como antes (a foto agora está na Biblioteca, sem nenhum Projeto usando).
5. Toque em "Adicionar" (app.add pt-BR.json:11) e depois na aba "Biblioteca" (app.library pt-BR.json:45). Você deve ver cada cartão com um pequeno botão redondo de lixeira no canto superior direito.
6. Toque num cartão (não na lixeira). Você deve ver o cartão marcado com um número.
7. Toque nele de novo. Você deve ver o número sumir.
8. Toque na lixeira da foto. Você deve ver a caixa "Remover da Biblioteca?" (gallery.remove_title pt-BR.json:251) com a foto, "Foto" (gallery.card_photo pt-BR.json:223), "O arquivo será apagado deste aparelho." (gallery.remove_gone pt-BR.json:248), "Cancelar" (app.cancel pt-BR.json:12) e "Remover" (gallery.remove_confirm pt-BR.json:246).
9. Toque em "Remover" (gallery.remove_confirm pt-BR.json:246). Você deve ver o cartão da foto sumir na hora.
10. Com o TalkBack ligado, toque na lixeira do vídeo. Você deve ouvir "Remover da Biblioteca: {item}" (gallery.remove_item pt-BR.json:249), com {item} como "Vídeo, {duration}" (gallery.card_video pt-BR.json:225) (por exemplo Vídeo, 0:08,0).
11. Toque na lixeira do vídeo. Você deve ver a caixa com "Vídeo, {duration}" (gallery.card_video pt-BR.json:225), "Usado em: {names}" (gallery.remove_used_in pt-BR.json:252) com o nome do Projeto, e "Continua nesses projetos, e o arquivo fica neste aparelho enquanto algum projeto ainda o usar." (gallery.remove_kept pt-BR.json:250).
12. Toque em "Remover" (gallery.remove_confirm pt-BR.json:246). Você deve ver o cartão do vídeo sair da Biblioteca (se eram os últimos cartões: "Os vídeos, fotos e músicas que você adicionar aparecem aqui." (app.library_empty pt-BR.json:46)).
13. Feche a Galeria, deslize o Juntu para fora e abra de novo. Você deve ver o clipe ainda na linha do tempo, e a foto sem voltar para a Biblioteca.
14. Toque para reproduzir ("Reproduzir" (app.play pt-BR.json:54)). Você deve ver o clipe ainda tocar.

Resultado: não confirmado

#### J-MU-7. A biblioteca de músicas da Incompetech (FL1 parte 7a)

1. Toque em "Música" (editor.tool.music pt-BR.json:139) na fileira de ferramentas. Você deve ver a folha "Adicionar música" (music.add_title pt-BR.json:389) com "Biblioteca de músicas" (music.from_library pt-BR.json:421), "MP3 dos Arquivos" (music.from_files pt-BR.json:419) e "Efeitos sonoros" (sfx.title pt-BR.json:500).
2. Toque em "Biblioteca de músicas" (music.from_library pt-BR.json:421). Você deve ver a lista com "{count, plural, one {# música} other {{shown} músicas}}" (music.count pt-BR.json:394) (o # é o número) mostrando 1.443 músicas.
3. Digite `funky` no campo de busca ("Buscar título, clima ou gênero" (music.search pt-BR.json:459)). Você deve ver a lista ficar só com as músicas funky.
4. Toque no botão redondo de reproduzir de `Funky Boxstep`. Você deve ver o botão virar pausa e o tempo contar, e ouvir a música.
5. Arraste a barra dela até o meio. Você deve ouvir a música pular para mais ou menos 2:38.
6. Toque para reproduzir outra música. Você deve ouvir a primeira parar e a outra tocar.
7. Toque no nome `Funky Boxstep`. Você deve ver, embaixo da lista, `Funky Boxstep` com "Adicionar ao Projeto" (music.save pt-BR.json:456).
8. Toque em "Adicionar ao Projeto" (music.save pt-BR.json:456). Você deve ver uma barra enchendo com % e "Cancelar" (app.cancel pt-BR.json:12).
9. Toque em "Cancelar" (app.cancel pt-BR.json:12). Você deve ver a barra parar e "Adicionar ao Projeto" (music.save pt-BR.json:456) de volta.
10. Toque em "Adicionar ao Projeto" (music.save pt-BR.json:456) de novo e espere. Você deve ver a folha fechar, o aviso ""{title}" adicionada. O crédito foi salvo junto." (music.added pt-BR.json:390) com `Funky Boxstep`, e uma faixa de música na linha do tempo.
11. Toque o Short. Você deve ouvir a faixa.

Resultado: não confirmado

#### J-MU-8. Efeitos sonoros da Kenney (FL1 partes 8 e 13; nomes em português desde o J-MU-9)

1. Ligue o modo avião (o APK guarda os efeitos nele mesmo). Você deve ver o ícone de avião na barra de status.
2. Abra um Short com um vídeo e arraste a linha do tempo até 0:02. Você deve ver a linha em 0:02.
3. Toque em "Música" (editor.tool.music pt-BR.json:139) e depois em "Efeitos sonoros" (sfx.title pt-BR.json:500). Você deve ver "{count, plural, one {# efeito} other {{shown} efeitos}}" (sfx.count pt-BR.json:491) (o # é o número) mostrando 315 efeitos, "Entra em {time} na linha do tempo." (sfx.at pt-BR.json:490) mostrando Entra em 0:02,0 na linha do tempo., e cada linha terminando em `CC0, Kenney (kenney.nl)`.
4. Digite `sino` no campo de busca. Você deve ver as linhas `Impacto de sino forte 000` até `Impacto de sino forte 004`.
5. Toque para reproduzir `Impacto de sino forte 001`. Você deve ouvir o sino sem internet, e ver o tempo contar.
6. Arraste a barra dele até o fim. Você deve ouvir o som pular para perto do fim.
7. Toque para reproduzir `Impacto de sino forte 000`. Você deve ouvir o primeiro parar e o segundo tocar.
8. Toque em "Adicionar" (sfx.add pt-BR.json:486) em `Impacto de sino forte 001`. Você deve ver a folha fechar, o aviso ""{name}" adicionado em {time}." (sfx.added pt-BR.json:488) mostrando "Impacto de sino forte 001" adicionado em 0:02,0., e um item contornado com o nome dele na faixa verde de música em 0:02.
9. Abra "Efeitos sonoros" (sfx.title pt-BR.json:500) de novo, digite `zap` e toque em "Adicionar" (sfx.add pt-BR.json:486) em `Choque 2`. Você deve ver o efeito por cima do sino, e nenhum selo "CC" em nenhum dos dois.
10. Toque o Short desde 0:00. Você deve ouvir o sino e o choque juntos em 2 s, e nada mais deles.
11. Exporte e toque o vídeo salvo. Você deve ouvir o mesmo, em 2 s.
12. Desligue o modo avião. Você deve ver a rede de volta.

Resultado: não confirmado

#### J-LM-10. Escuro como padrão, e a troca de tema (FB8, FB9)

1. Deixe o próprio celular no modo claro (Configurações > Tela > Modo claro; nome não confirmado). Você deve ver as telas do Android claras.
2. Deslize o Juntu para fora e abra. Você deve ver a tela de abertura com o "J" e o editor escuros (se você já escolheu claro no Juntu, ele abre claro: toque na lua primeiro, passo 5).
3. Olhe a barra do alto ao lado de "Mais" (app.more pt-BR.json:22). Você deve ver um botão redondo de sol que o TalkBack lê como "Mudar para o modo claro" (theme.to_light pt-BR.json:501).
4. Toque no sol. Você deve ver o Juntu ficar claro numa transição curta, e o botão mostrar uma lua que o TalkBack lê como "Mudar para o modo escuro" (theme.to_dark pt-BR.json:503).
5. Deslize o Juntu para fora e abra de novo. Você deve ver o Juntu ainda claro.
6. Toque na lua. Você deve ver o Juntu escuro de novo.
7. Toque em "Mais" (app.more pt-BR.json:22). Você deve ver a linha "Mudar para o modo claro" (theme.to_light pt-BR.json:501) com um sol.
8. Toque nessa linha. Você deve ver o menu fechar e o Juntu claro.
9. Toque em "Mais" (app.more pt-BR.json:22) e depois em "Mudar para o modo escuro" (theme.to_dark pt-BR.json:503). Você deve ver o Juntu escuro de novo.

Resultado: não confirmado

### Linhas do JO1

#### J-IG-2, J-IG-3, J-IG-7, J-IG-1. A grade própria da Galeria com as mídias do celular (`docs/handoff/jo1-w1-notes.md`, com os passos do F1, F1b e F1c)

O Java por trás desta grade nunca rodou num aparelho: esta é a primeira vez. Os passos 4 a 8 e 33 a 37 precisam do Android 14 ou mais novo (a escolha "só fotos selecionadas"); no Android 13, o Android só oferece permitir ou negar: permita e pule esses passos. As palavras do próprio Android (diálogos, Configurações) dependem da versão do Android.

1. Antes de começar, abra Configurações > Apps > Juntu > Permissões (nome não confirmado) e deixe Fotos e vídeos e Música e áudio como não permitidos (palavras do Android; nome não confirmado). Você deve ver os dois como não permitidos, para a Galeria começar do primeiro estado.
2. Abra o Juntu e toque em "Adicionar" (app.add pt-BR.json:11). Você deve ver a Galeria com duas abas sob os botões, "Neste celular" (gallery.phone pt-BR.json:243) acesa e "Biblioteca" (app.library pt-BR.json:45), e sob os chips o cartão "Deixe o Juntu ver suas fotos e vídeos" (gallery.permission.title pt-BR.json:240) com o botão "Permitir acesso" (gallery.permission.allow pt-BR.json:232) (ainda sem diálogo do Android).
3. Toque em "Permitir acesso" (gallery.permission.allow pt-BR.json:232). Você deve ver o diálogo de permissão do próprio Android.
4. Escolha Selecionar fotos e vídeos (palavras do Android), marque 2 vídeos e toque em Permitir. Você deve ver só esses 2 na grade e a linha "Você escolheu só algumas fotos e vídeos. Quer escolher mais?" (gallery.permission.limited pt-BR.json:236).
5. Toque em "Escolher mais" (gallery.permission.choose_more pt-BR.json:234). Você deve ver de novo a tela de seleção do Android.
6. Marque mais 1 foto e confirme. Você deve ver 3 itens na grade.
7. Toque em "Escolher mais" (gallery.permission.choose_more pt-BR.json:234) de novo. Você deve ver a tela de seleção do Android.
8. Escolha Permitir tudo (palavras do Android). Você deve ver os vídeos e fotos mais novos do celular, sem a linha.
9. Olhe o cartão de um vídeo. Você deve ver a imagem dele e um selo com o ícone de filme e a duração (por exemplo 0:12).
10. Role até o fim da grade e toque em "Mostrar mais" (gallery.show_more pt-BR.json:256). Você deve ver mais itens embaixo, nenhum repetido.
11. Toque em "Vídeos" (gallery.videos pt-BR.json:258). Você deve ver só vídeos.
12. Toque em "Álbuns" (gallery.albums pt-BR.json:218). Você deve ver a lista dos seus álbuns (por exemplo `Camera`, `WhatsApp Video`), cada um com um número.
13. Aperte Voltar do Android. Você deve ver a lista fechar e a Galeria continuar aberta.
14. Toque em "Álbuns" (gallery.albums pt-BR.json:218) e depois em `Camera`. Você deve ver só os itens desse álbum e o chip escrito `Camera`.
15. Toque em "Tudo" (gallery.all pt-BR.json:219). Você deve ver de novo todos os vídeos e fotos e o chip escrito "Álbuns" (gallery.albums pt-BR.json:218).
16. Toque em "Música" (gallery.music pt-BR.json:231). Você deve ver o Android pedir acesso a música e áudio (na primeira vez).
17. Permita. Você deve ver suas músicas com título, artista e duração.
18. Toque no botão de reproduzir de uma música. Você deve ouvir a música e ver a barra andar.
19. Arraste a barra dessa música até o meio. Você deve ouvir a música pular para lá.
20. Toque para reproduzir uma segunda música. Você deve ouvir só a segunda, com o ícone de pausa na linha dela e o de reproduzir na primeira.
21. Enquanto o botão da segunda ainda gira, toque nele de novo. Você não deve ouvir nada até ela começar, e então a segunda (nunca a primeira).
22. Toque para reproduzir uma terceira música e logo em seguida na aba "Biblioteca" (app.library pt-BR.json:45). Você deve ver a Biblioteca.
23. Toque em "Neste celular" (gallery.phone pt-BR.json:243). Você deve ver a terceira música com o ícone de reproduzir (parada).
24. Toque para reproduzir essa terceira música. Você deve ouvir a terceira (não a segunda).
25. Toque para reproduzir uma música e arraste a barra de outra música sem soltar. Você deve ver a barra da música que toca continuar andando no tempo dela.
26. Solte a barra. Você deve ouvir a segunda música tocar a partir de onde você soltou.
27. Toque para reproduzir uma música e logo em seguida aperte Voltar do Android. Você deve ver a Galeria fechar e não ouvir nada, nem na hora nem alguns segundos depois.
28. Abra a Galeria de novo, toque em "Música" (gallery.music pt-BR.json:231), toque para reproduzir uma música e logo em seguida no X lá em cima. Você deve ver a Galeria fechar e não ouvir nada.
29. Abra a Galeria, toque em "Música" (gallery.music pt-BR.json:231) e toque para reproduzir uma música. Você deve ouvir a música.
30. Toque em "Gravar" (capture.open pt-BR.json:633). Você deve ver a tela de gravação e ouvir a música parar.
31. Aperte Voltar do Android, toque para reproduzir a música de novo e toque em "Escolher arquivos" (app.choose_files pt-BR.json:13). Você deve ver o seletor de arquivos do Android e não ouvir música.
32. Aperte Voltar do Android para fechar o seletor, toque para reproduzir a música de novo e aperte o botão Início. Você deve ouvir a música parar.
33. Em Configurações > Apps > Juntu > Permissões > Fotos e vídeos, escolha Permitir acesso limitado e escolha duas fotos (palavras do Android; nome não confirmado). Você deve ver o Android guardar as duas fotos.
34. Volte ao Juntu e abra a Galeria. Você deve ver só essas duas fotos, com a linha "Você escolheu só algumas fotos e vídeos. Quer escolher mais?" (gallery.permission.limited pt-BR.json:236).
35. Toque em "Álbuns" (gallery.albums pt-BR.json:218). Você deve ver seus álbuns com os números.
36. Com a lista ainda aberta, toque em "Escolher mais" (gallery.permission.choose_more pt-BR.json:234) e, na tela do Android, escolha Permitir tudo. Você deve ver a lista de álbuns de novo com os números (sem ficar girando) e todos os seus vídeos e fotos embaixo.
37. Nas Configurações, deixe Fotos e vídeos do Juntu em Permitir acesso limitado de novo com duas fotos, depois nas Configurações escolha Permitir tudo, e então volte ao Juntu (com a Galeria ainda aberta). Você deve ver todos os seus vídeos e fotos e nenhuma linha "Você escolheu só algumas fotos e vídeos. Quer escolher mais?" (gallery.permission.limited pt-BR.json:236).
38. Role até o fim da grade e toque em "Mostrar mais" (gallery.show_more pt-BR.json:256) até ele sumir. Você deve ver mais itens a cada toque, nenhum repetido, e o botão sumir no fim.
39. Toque em "Música" (gallery.music pt-BR.json:231) e toque no "+" de uma música. Você deve ver a música com o número 1.
40. Toque em "Vídeos" (gallery.videos pt-BR.json:258) e em 2 vídeos. Você deve ver os vídeos com os números 2 e 3, e "Adicionar # clipes" (gallery.add pt-BR.json:217) (o # é o número) mostrando Adicionar 3 clipes embaixo.
41. Toque em "Adicionar # clipes" (gallery.add pt-BR.json:217) (o # é o número). Você deve ver "Copiando {n} de {total}" (gallery.copying pt-BR.json:226) (Copiando 1 de 3, depois 2, 3), depois a Galeria fechar com 2 clipes na linha do tempo e a música na faixa de música.
42. Toque em "Adicionar" (app.add pt-BR.json:11) e depois na aba "Biblioteca" (app.library pt-BR.json:45). Você deve ver a Biblioteca com os 3 itens novos primeiro.
43. No Chrome do Redmi (a versão web), toque em "Adicionar" (app.add pt-BR.json:11) e depois em "Escolher arquivos" (app.choose_files pt-BR.json:13). Você deve ver arquivos de música também.
44. Escolha um .mp3. Você deve ver o .mp3 na faixa de música.

Resultado: não confirmado

#### J-IG-10. Duração e movimento da foto (`docs/handoff/jo1-w2-notes.md` parte 1, com F2, F1c e F4b)

1. Toque em "Adicionar" (app.add pt-BR.json:11). Você deve ver a Galeria.
2. Escolha uma foto do celular ("Fotos" (gallery.photos pt-BR.json:244), uma foto, "Adicionar # clipe" (gallery.add pt-BR.json:217) (o # é o número)). Você deve ver um clipe "Foto {n}" (app.photo_n pt-BR.json:53) (Foto 1, 0:03,0) na linha do tempo.
3. Toque nesse clipe. Você deve ver, na fileira de ferramentas, "Foto" (editor.tool.photo pt-BR.json:808) (ícone de imagem) ao lado de "Reenquadrar" (editor.tool.reframe pt-BR.json:141).
4. Toque em "Foto" (editor.tool.photo pt-BR.json:808). Você deve ver o painel "Foto" (photo.title pt-BR.json:809) com "Aproximar" (photo.motion_in pt-BR.json:812) destacado, "Afastar" (photo.motion_out pt-BR.json:813), "Para a esquerda" (photo.motion_left pt-BR.json:814), "Para a direita" (photo.motion_right pt-BR.json:815), "Nenhum" (photo.motion_none pt-BR.json:816), e "Duração" (photo.length pt-BR.json:817) com "{n} s" (photo.seconds pt-BR.json:818) mostrando 3,0 s; na primeira vez também a dica "Escolha um movimento e ele toca na hora na prévia." (tip.photo pt-BR.json:827) com "OK" (tip.ok pt-BR.json:820).
5. Toque em "Para a esquerda" (photo.motion_left pt-BR.json:814). Você deve ver a prévia tocar a foto uma vez, a imagem deslizando para a esquerda, e parar no início da foto.
6. Toque em "Desfazer" (editor.tool.undo pt-BR.json:147). Você deve ver "Aproximar" (photo.motion_in pt-BR.json:812) destacado de novo.
7. Arraste o controle "Duração" (photo.length pt-BR.json:817) até o fim, à direita. Você deve ver 10,0 s e o clipe na linha do tempo crescer para 0:10,0.
8. Toque em "Exportar" (export.action pt-BR.json:168) e espere o Short. Você deve ver a foto no Short se mover do mesmo jeito que na prévia.
9. Com o celular em pé, ponha a agulha 0,3 s dentro de um clipe de foto e olhe "Dividir" (editor.tool.split pt-BR.json:143). Você deve ver "Dividir" (editor.tool.split pt-BR.json:143) apagado (não dá para cortar ali).
10. Ponha a agulha no meio da foto, toque na foto, em "Foto" (editor.tool.photo pt-BR.json:808) e em "Para a esquerda" (photo.motion_left pt-BR.json:814). Você deve ver a foto deslizar para a esquerda na prévia.
11. Toque na junção antes dessa foto e depois em "Cortina" (editor.transition.wipe pt-BR.json:161). Você deve ver a borda da cortina atravessar como uma linha reta, com a foto se movendo atrás, e a borda sem pular quando a cortina termina.
12. Toque num clipe de foto e abra o painel "Foto" (photo.title pt-BR.json:809) dele. Você deve ver o controle "Duração" (photo.length pt-BR.json:817) ir até 10 s.
13. Mude o idioma para alemão ("Mais" (app.more pt-BR.json:22), "Idioma" (settings.language pt-BR.json:477), "Deutsch" (settings.language.de pt-BR.json:480)) e toque em "Foto" (editor.tool.photo de.json:806) num clipe de foto. Você deve ver "Heranzoomen" (photo.motion_in de.json:810) e "Herauszoomen" (photo.motion_out de.json:811) em "Bewegung" (photo.motion de.json:809), inteiros, sem corte.
14. Volte ("Mehr" (app.more de.json:22), "Sprache" (settings.language de.json:477), "Português" (settings.language.pt-BR de.json:481)). Você deve ver o Juntu em português de novo.

Resultado: não confirmado

#### J-PR-3. Um Projeto de exemplo e dicas de uma vez só (`docs/handoff/jo1-w2-notes.md` parte 2, com F2)

O exemplo só é feito num aparelho sem nenhum Projeto do Juntu, então isto usa a versão web numa guia anônima do Chrome (armazenamento vazio; seus Projetos no APK não são tocados). O Chrome pode mostrar ali "Navegação privada: seu Short e seus vídeos somem quando você fechar esta aba." (app.private_notice pt-BR.json:56).

1. No Chrome do Redmi, abra uma nova guia anônima. Você deve ver a página da guia anônima.
2. Abra https://sellspark-ai.github.io/juntu-device-test/app/. Você deve ver a tela de abertura do Juntu.
3. Espere a tela de abertura sumir. Você deve ver o editor com o projeto "Exemplo: Dia de sol" (sample.project.name pt-BR.json:476), três clipes "Foto {n}" (app.photo_n pt-BR.json:53) (Foto 1, Foto 2, Foto 3) na linha do tempo, e a legenda "Dia de sol" (sample.subtitle pt-BR.json:819) na prévia.
4. Toque em "Reproduzir" (app.play pt-BR.json:54) (o botão redondo). Você deve ver a imagem do sol se aproximar, a praia deslizar para a esquerda, o campo se afastar, e ouvir um toque curto em 0:03.
5. Toque no primeiro clipe e depois em "Foto" (editor.tool.photo pt-BR.json:808). Você deve ver uma linha no alto: "Escolha um movimento e ele toca na hora na prévia." (tip.photo pt-BR.json:827) com "OK" (tip.ok pt-BR.json:820).
6. Toque em "OK" (tip.ok pt-BR.json:820). Você deve ver a linha sumir; o painel "Foto" (photo.title pt-BR.json:809) continua.
7. Toque em "Foto" (editor.tool.photo pt-BR.json:808) duas vezes (fechar e abrir). Você deve ver que nenhuma dica aparece.
8. Toque em "Mais" (app.more pt-BR.json:22) (os três pontos) e depois em "Mostrar dicas de novo" (menu.tips_again pt-BR.json:830). Você deve ver o menu fechar e "As dicas vão aparecer de novo." (tip.reset_done pt-BR.json:829).
9. Toque em "Foto" (editor.tool.photo pt-BR.json:808) duas vezes. Você deve ver a dica de novo.
10. Recarregue a página. Você deve ver o mesmo projeto "Exemplo: Dia de sol" (sample.project.name pt-BR.json:476).
11. Toque em "Mais" (app.more pt-BR.json:22) e depois em "Projetos" (projects.title pt-BR.json:785). Você deve ver só esse Projeto.
12. Feche todas as guias anônimas, abra uma nova guia anônima e abra o endereço web do Juntu de novo. Você deve ver a tela de abertura.
13. Assim que a tela de abertura sumir, toque em "Adicionar" (app.add pt-BR.json:11). Você deve ver a "Galeria" (gallery.title pt-BR.json:257).
14. Espere 10 segundos e escolha uma foto com "Escolher arquivos" (app.choose_files pt-BR.json:13). Você deve ver a Galeria fechar e o editor com "Meu Short" (project.default_name pt-BR.json:464) e um clipe "Foto {n}" (app.photo_n pt-BR.json:53) (Foto 1), não "Exemplo: Dia de sol" (sample.project.name pt-BR.json:476).
15. Toque em "Mais" (app.more pt-BR.json:22) e depois em "Projetos" (projects.title pt-BR.json:785). Você deve ver "Exemplo: Dia de sol" (sample.project.name pt-BR.json:476) e "Meu Short" (project.default_name pt-BR.json:464) na lista.
16. Vire o celular de lado, aperte Voltar para fechar a lista e toque em "Música" (editor.tool.music pt-BR.json:139). Você deve ver a linha "A música abaixa sozinha quando alguém fala." (tip.music pt-BR.json:823) com "OK" (tip.ok pt-BR.json:820) acima do painel "Adicionar música" (music.add_title pt-BR.json:389), e o título e o botão de fechar do painel livres.
17. Toque em "OK" (tip.ok pt-BR.json:820) e depois em "Biblioteca de músicas" (music.from_library pt-BR.json:421). Você deve ver a lista de músicas desde o topo, sem dica.

Resultado: não confirmado

#### J-MU-9. Nomes dos efeitos em português e alemão (`docs/handoff/jo1-w3-notes.md`, com o acompanhamento do orquestrador e o item 8 do F4)

1. Com o celular em pé, abra um Short e toque em "Música" (editor.tool.music pt-BR.json:139). Você deve ver a folha "Adicionar música" (music.add_title pt-BR.json:389) com "Efeitos sonoros" (sfx.title pt-BR.json:500).
2. Toque em "Efeitos sonoros" (sfx.title pt-BR.json:500). Você deve ver os chips "Todos os pacotes" (sfx.all_packs pt-BR.json:489), `Sons de impacto`, `Sons de interface`, `Áudio de UI`, `Áudio digital`; o título `Sons de impacto` (com a contagem); as primeiras linhas `Passo no carpete 000`, `Passo no carpete 001`, com `passo` embaixo de cada uma; e o campo de busca com "Buscar (ex.: vidro, clique)" (sfx.search pt-BR.json:499).
3. Digite `sino` na busca. Você deve ver 5 linhas, `Impacto de sino forte 000` até `Impacto de sino forte 004`, cada uma inteira, terminando no seu número.
4. Apague e digite `confirmacao` (sem acento). Você deve ver as linhas `Confirmação 001` até `Confirmação 004` em `Sons de interface`.
5. Apague e digite `glass`. Você deve ver as linhas de vidro, `Impacto de vidro forte 000` e outras, e `Vidro 001` até `Vidro 006` (o inglês ainda funciona).
6. Toque em "Adicionar" (sfx.add pt-BR.json:486) numa linha. Você deve ver o aviso ""{name}" adicionado em {time}." (sfx.added pt-BR.json:488) com o nome do efeito em português, e esse nome em português na faixa de música.
7. Mude o idioma para alemão ("Mais" (app.more pt-BR.json:22), "Idioma" (settings.language pt-BR.json:477), "Deutsch" (settings.language.de pt-BR.json:480)) e toque em "Musik" (editor.tool.music de.json:139) e "Soundeffekte" (sfx.title de.json:500). Você deve ver a lista de efeitos em alemão.
8. Digite `oeffnen` no campo de busca ("Suchen, z. B. Glas oder Klick" (sfx.search de.json:499)). Você deve ver os quatro efeitos `Öffnen`.
9. Feche a lista e volte ("Mehr" (app.more de.json:22), "Sprache" (settings.language de.json:477), "Português" (settings.language.pt-BR de.json:481)). Você deve ver o Juntu em português de novo.

Resultado: não confirmado

#### J-DV-6. Instalar o Juntu pelo Chrome; o service worker (`docs/handoff/jo1-w4-notes.md` parte 1, com F4 e F4b)

Chrome no Redmi, o endereço web https://sellspark-ai.github.io/juntu-device-test/app/ (não anônimo), a não ser que o passo diga o APK.

1. Abra o endereço web do Juntu no Chrome. Você deve ver o Juntu abrir como antes.
2. Use por uns 30 segundos (toque em "Mais" (app.more pt-BR.json:22) e feche). Você deve ver nada novo ainda.
3. Toque em "Mais" (app.more pt-BR.json:22) (o botão "..." no alto). Você deve ver uma linha "Instalar o Juntu" (install.action pt-BR.json:502) com um ícone de celular, acima de "Copiar informações para o suporte" (app.system.copy pt-BR.json:23). (O Chrome decide quando oferece instalar; se a linha não estiver ali, use o Juntu mais um pouco e olhe de novo.)
4. Toque em "Instalar o Juntu" (install.action pt-BR.json:502). Você deve ver o menu fechar e a caixa de instalação do próprio Chrome com o ícone do Juntu (as palavras são do Chrome).
5. Confirme na caixa do Chrome. Você deve ver o ícone do Juntu na tela inicial.
6. Abra o Juntu por esse ícone e toque em "Mais" (app.more pt-BR.json:22). Você deve ver o Juntu sem a barra de endereço do Chrome e sem a linha "Instalar o Juntu" (install.action pt-BR.json:502).
7. Ative o modo avião, feche o Juntu nos apps recentes e abra pelo ícone. Você deve ver o Juntu abrir com seus Projetos.
8. Desative o modo avião. Num lugar com sinal fraco (uma barra, sem Wi-Fi), feche o Juntu e abra pelo ícone. Você deve ver o Juntu abrir em uns 5 segundos, sem uma longa tela branca.
9. De volta a uma boa conexão, feche o Juntu e abra pelo ícone. Você deve ver o Juntu abrir como antes.
10. Só se o endereço estiver fora do ar com uma página de erro: abra o Juntu pelo ícone. Você deve ver o Juntu abrir pela cópia guardada, não pela página de erro do GitHub.
11. No Chrome, abra o Juntu pelo endereço uma vez e espere 30 segundos num Wi-Fi bom. Você deve ver o Juntu abrir.
12. Ative o modo avião, feche o Juntu e abra de novo. Você deve ver o Juntu abrir.
13. Ainda sem rede, toque em "Música" (editor.tool.music pt-BR.json:139), depois em "Efeitos sonoros" (sfx.title pt-BR.json:500), e toque em "Adicionar" (sfx.add pt-BR.json:486) num efeito que você nunca adicionou. Você deve ver ""{name}" adicionado em {time}." (sfx.added pt-BR.json:488) e o efeito na linha do tempo (a prévia dele não toca sem rede).
14. Ainda sem rede, digite o endereço com `THIRD-PARTY-NOTICES.txt` no final. Você deve ver a página "sem internet" do próprio Chrome, não o Juntu.
15. Desative o modo avião. Você deve ver a rede de volta.
16. No APK, toque em "Mais" (app.more pt-BR.json:22). Você deve ver nenhuma linha "Instalar o Juntu" (install.action pt-BR.json:502).

Resultado: não confirmado

#### J-LM-7. Vibração e movimento com mola (`docs/handoff/jo1-w4-notes.md` parte 2, com F4; a vibração das gravações está nas correções das revisões abaixo)

O APK, depois o mesmo no Chrome.

1. Abra o Juntu e toque em "Adicionar" (app.add pt-BR.json:11). Você deve sentir uma vibração curta e leve e ver a Galeria abrir.
2. Toque em "Escolher arquivos" (app.choose_files pt-BR.json:13) e escolha um vídeo. Você deve sentir uma vibração dupla quando o clipe entra na linha do tempo, e ver o "Salvo" (editor.saved pt-BR.json:135) verde dar um pulo.
3. Toque no clipe na linha do tempo. Você deve sentir um toque bem curto e ver o clipe se acomodar com um pequeno pulo para cima e para baixo; as duas alças dos lados ficam no lugar (teste também num clipe longo, de 30 s ou mais).
4. Toque em "Volume" (editor.tool.volume pt-BR.json:148). Você deve sentir uma vibração leve e ver o painel subir com uma mola a partir da fileira de ferramentas.
5. Feche o painel e toque em "Excluir" (app.delete pt-BR.json:25). Você deve sentir uma vibração mais firme e ver o clipe sumir.
6. Toque em "Desfazer" (editor.tool.undo pt-BR.json:147). Você deve sentir uma vibração leve e ver o clipe voltar.
7. Toque em "Exportar" (export.action pt-BR.json:168) (e em "Exportar" (export.action pt-BR.json:168) de novo em "Salvar em" (export.dest.title pt-BR.json:175), se abrir) e espere terminar. Você deve sentir uma vibração dupla com "Pronto! Seu Short foi criado." (export.done.title pt-BR.json:170).

Resultado: não confirmado

### As correções das revisões

#### Revisão 4 M1 e F4: nenhuma vibração enquanto uma gravação está ao vivo (`docs/handoff/jo1-review4-7e8bfcf.md`)

O APK (o Chrome no Redmi vibra do mesmo jeito).

1. Abra um Projeto com pelo menos um clipe e toque no "Gravar" (voice.record pt-BR.json:602) vermelho. Você deve ver o 3-2-1 ("Gravando em {seconds}" (voice.countdown pt-BR.json:587)) e depois "Gravando…" (voice.recording pt-BR.json:603), e não sentir vibração da contagem até você parar.
2. Fale alguns segundos e toque em "Parar" (voice.stop pt-BR.json:613). Você deve ver a gravação salva, o clipe de voz adicionado e "Ficou ótimo!" (voice.done pt-BR.json:589), e sentir uma vibração (dupla) só depois que a linha de gravação some, não no toque em "Parar" (voice.stop pt-BR.json:613).
3. Toque o clipe de voz. Você não deve ouvir clique nem batida no começo ou no fim.
4. Toque no "Gravar" (voice.record pt-BR.json:602) vermelho e, durante a contagem 3-2-1, toque nele de novo. Você deve ver a contagem parar e nenhum clipe de voz aparecer, e não sentir vibração dupla.
5. Toque em "Adicionar" (app.add pt-BR.json:11) e depois em "Gravar" (capture.open pt-BR.json:633). Você deve ver a tela da câmera.
6. Toque em "Gravar" (capture.record pt-BR.json:645). Você deve ver a gravação começar, e não sentir vibração quando ela começa.
7. Toque em "Pausar" (capture.pause pt-BR.json:649). Você deve ver "Pausado" (capture.paused pt-BR.json:651), e não sentir vibração.
8. Toque em "Continuar" (capture.resume pt-BR.json:650). Você deve ver a gravação continuar, e não sentir vibração.
9. Toque em "Parar" (capture.stop pt-BR.json:646). Você deve ver "Terminando a gravação" (capture.saving pt-BR.json:652) e depois o cartão da gravação, e sentir uma vibração dupla só depois que a gravação é salva.
10. Toque essa gravação. Você não deve ouvir clique nem zumbido nela.
11. Mude "Duração: {value}" (capture.limit pt-BR.json:655) para "{n} s" (capture.seconds pt-BR.json:658) com {n} = 15, toque em "Gravar" (capture.record pt-BR.json:645) e espere. Você deve ver, depois de 15 segundos, "Parou no limite de duração. A gravação ficou no Juntu." (capture.stopped_limit pt-BR.json:683), e sentir uma vibração de aviso mais longa (longa, pausa, longa) depois da parada, não a vibração dupla.

Resultado: não confirmado

#### Revisão 5 L1: um toque duplo em Gravar começa uma gravação só

1. Feche a câmera e a Galeria, abra um Projeto com um clipe e toque duas vezes rápido no "Gravar" (voice.record pt-BR.json:602) vermelho. Você deve ver um 3-2-1 só e depois uma gravação só ("Gravando…" (voice.recording pt-BR.json:603)).
2. Toque em "Parar" (voice.stop pt-BR.json:613). Você deve ver um clipe de voz novo na faixa de voz (não dois), e sentir a vibração dupla depois que ele é salvo.
3. Feche o painel de Voz e toque em "Mais" (app.more pt-BR.json:22). Você deve sentir o celular ainda vibrar no toque (uma vibração curta e leve).
4. Feche o menu. Você deve ver o editor.

Resultado: não confirmado

#### Revisão 5 L3: as miniaturas da Galeria

1. Toque em "Adicionar" (app.add pt-BR.json:11) e, em "Neste celular" (gallery.phone pt-BR.json:243), role rápido bem para baixo. Você deve ver os quadros brilhando enquanto as miniaturas carregam.
2. Enquanto as miniaturas ainda carregam, feche a Galeria (o X no alto). Você deve ver o editor.
3. Logo em seguida, abra a Galeria de novo. Você deve ver a grade de novo.
4. Repita os passos 2 e 3 três vezes, rápido, e espere todos os quadros visíveis carregarem. Você deve ver cada quadro com a sua imagem (ou, num item sem miniatura, o seu ícone), e nenhum quadro quebrado, desenhado pela metade ou cinza.

Resultado: não confirmado

#### Revisão 4 L2: itens sem data

1. Em "Neste celular" (gallery.phone pt-BR.json:243) com "Tudo" (gallery.all pt-BR.json:219), role até o fim e toque em "Mostrar mais" (gallery.show_more pt-BR.json:256) até ele sumir. Você deve ver mais itens a cada toque, nenhum repetido.
2. Olhe os últimos itens. Você deve ver os itens sem data, se houver (alguns apps copiam arquivos sem data; talvez você não saiba quais), no fim, por último, sem faltar nenhum. Se não der para saber, anote "não sei".

Resultado: não confirmado

### J-IG-17. Uma gravação adicionada pela câmera toca (sem travar)

1. Abra um Projeto com um clipe. Você deve ver o editor.
2. Toque em "Adicionar" (app.add pt-BR.json:11) e depois em "Gravar" (capture.open pt-BR.json:633). Você deve ver a tela da câmera.
3. Toque em "Gravar" (capture.record pt-BR.json:645) e grave uns 5 segundos. Você deve ver o tempo contar.
4. Toque em "Parar" (capture.stop pt-BR.json:646). Você deve ver um cartão novo.
5. Toque em "Adicionar ao Projeto" (capture.add_project pt-BR.json:710) nesse cartão. Você deve ver "Adicionando" (capture.adding pt-BR.json:711) e depois "Adicionado ao Projeto." (capture.added pt-BR.json:712).
6. Toque em "Fechar" (capture.close pt-BR.json:635) e feche a Galeria se ela aparecer. Você deve ver o editor com a gravação na linha do tempo.
7. Toque para reproduzir ("Reproduzir" (app.play pt-BR.json:54)). Você deve ver o Short tocar passando pela gravação até o fim, com a imagem e a agulha andando, sem travar.

Resultado: não confirmado

### Linhas do JO3: o teleprompter (J-IG-18, J-IG-19, J-IG-20) e dividir a voz (J-VO-12)

Novo no C3 (`DESIGN-NOTE-JO3.md`, aprovado em D426.5, com D426.6, D426.7 e D426.12). Faça depois do J-IG-17 e antes do GS1 R1. Prepare antes: um Projeto com um clipe de vídeo de 15 s ou mais na faixa de Clipes, e um roteiro de pelo menos 40 linhas (qualquer texto; cole o mesmo parágrafo várias vezes).

#### J3-1. Texto menor (J-IG-20)

1. Toque em "Adicionar" (app.add pt-BR.json:11) e depois em "Gravar" (capture.open pt-BR.json:633). Você deve ver a tela da câmera com a imagem da câmera.
2. Toque no botão "Teleprompter" (capture.prompter pt-BR.json:720). Você deve ver a folha "Teleprompter" (capture.prompter.title pt-BR.json:721) com a caixa "Roteiro" (capture.prompter.script pt-BR.json:722).
3. Cole o roteiro em "Roteiro" (capture.prompter.script pt-BR.json:722). Você deve ver o texto na caixa.
4. Confira que "Mostrar por cima da câmera" (capture.prompter.show pt-BR.json:728) está ligado. Você deve ver a chave ligada.
5. Arraste o controle do tamanho do texto todo para a esquerda. Você deve ver o rótulo "Tamanho do texto: 14" ("Tamanho do texto: {n}" (capture.prompter.size pt-BR.json:725) com 14).
6. Toque em "Pronto" (capture.done pt-BR.json:642). Você deve ver a caixa de texto sobre a câmera com letra pequena e muito mais linhas do que antes (cerca de três vezes mais do que no menor tamanho antigo).
7. Leia o texto a uns 50 cm. Você deve conseguir ler (anote se dá para ler).

Resultado: não confirmado

#### J3-2. Vídeo, tela normal: tocar, deslizar e a barra de cima (J-IG-18)

1. Toque uma vez no texto (ainda sem gravar). Você deve ver um sinal redondo de reproduzir no meio da caixa por um instante e o texto começar a rolar (um ensaio).
2. Toque de novo no texto. Você deve ver um sinal de pausa por um instante, o texto parar e "Pausado. Toque para continuar." (capture.prompter.held pt-BR.json:732).
3. Toque de novo. Você deve ver o texto voltar a rolar.
4. Ponha um dedo no texto, deslize uns 3 cm para baixo e solte. Você deve ver o texto seguir o dedo, voltando no roteiro, ficar parado enquanto o dedo está nele e voltar a rolar dali quando você solta. A caixa em si não se move.
5. Deslize o texto uns 3 cm para cima. Você deve ver o texto pular para a frente e continuar rolando.
6. Toque no texto para pausar e depois deslize para baixo. Você deve ver o texto se mover e continuar pausado ("Pausado. Toque para continuar." (capture.prompter.held pt-BR.json:732) continua na tela).
7. Toque no texto para continuar. Você deve ver o texto voltar a rolar.
8. Ponha um dedo na barrinha no alto, no meio da caixa, e arraste uns 2 cm para baixo. Você deve ver a caixa inteira se mover com o dedo e o texto continuar rolando.
9. Arraste o canto de baixo, à direita, da caixa. Você deve ver a caixa mudar de tamanho.
10. Toque no botão redondo "Gravar" (capture.record pt-BR.json:645) para começar uma gravação. Você deve ver o tempo da gravação contando e o texto rolando de onde estava.
11. Durante a gravação, repita os passos 2 a 8 (tocar, tocar, deslizar para baixo, deslizar para cima, pausar e deslizar, continuar, barra de cima). Você deve ver o mesmo de antes, e a gravação continua (o tempo continua contando; nada a para).
12. Pare a gravação com o botão "Parar" (capture.stop pt-BR.json:646). Você deve ver aparecer um cartão da gravação.

Resultado: não confirmado

#### J3-3. Vídeo, tela cheia (J-IG-19)

1. Toque no ícone de expandir no canto de cima, à direita, da caixa de texto (o nome dele é "Tela cheia" (capture.prompter.full pt-BR.json:726)). Você deve ver o texto ocupar toda a área da câmera entre a barra de cima e os controles de baixo, a imagem da câmera aparecendo fraca por trás, e o ícone virar um ícone de recolher ("Sair da tela cheia" (capture.prompter.full_exit pt-BR.json:727)) no canto de cima, à esquerda, do texto (em tela cheia ele fica à esquerda, longe dos controles de zoom e de luz da direita).
2. Olhe a barra de cima e os controles de baixo. Você deve ver tudo ainda lá: o botão de fechar, o botão de gravar, os botões de opção e os cartões das gravações.
3. Toque no botão "Gravar" (capture.record pt-BR.json:645). Você deve ver uma gravação começar, com o texto em tela cheia.
4. Toque no texto. Você deve ver o texto pausar, com o sinal de pausa; toque de novo: ele volta a rolar.
5. Deslize o texto para baixo e depois para cima. Você deve ver o texto seguir o dedo e continuar rolando depois que você solta.
6. Procure a barrinha de cima e o canto. Você não deve ver nenhum dos dois (a caixa ocupa a área toda, então não há o que mover).
7. Use o Voltar do Android uma vez (o gesto). Você deve ver o texto voltar para a caixa, sem "Parar a gravação?" (capture.stop_ask.title pt-BR.json:690), e a gravação continuando.
8. Toque de novo no ícone de expandir e depois no de recolher. Você deve ver a tela cheia abrir e fechar com um toque cada, com a gravação continuando.
9. Pare a gravação com o botão "Parar" (capture.stop pt-BR.json:646). Você deve ver aparecer um cartão da gravação.
10. Vire o Redmi de lado (com a rotação automática ligada) e toque no ícone de expandir. Você deve ver o texto ocupar a área da câmera, com o ícone de recolher no canto de cima, à esquerda.
11. Se o controle "Zoom" (capture.zoom pt-BR.json:662) aparecer à direita, olhe para ele e para o ícone de recolher. Você deve ver o controle de zoom ao lado do texto, e não por cima do ícone de recolher.
12. Toque uma vez no ícone de recolher. Você deve ver a caixa normal de novo (um toque basta). Deixe o Redmi em pé de novo.

Resultado: não confirmado

#### J3-4. A tela cheia nunca é obrigatória (vídeo; D426.7)

1. Toque no ícone de expandir para o texto ficar em tela cheia. Você deve ver o texto ocupar a área da câmera.
2. Feche a tela da câmera com "Fechar" (capture.close pt-BR.json:635) e abra de novo com "Gravar" (capture.open pt-BR.json:633). Você deve ver o texto abrir de novo em tela cheia (o Juntu lembra).
3. Toque no ícone de recolher ("Sair da tela cheia" (capture.prompter.full_exit pt-BR.json:727)). Você deve ver a caixa normal e a imagem da câmera se movendo normalmente.
4. Feche a tela da câmera e abra de novo. Você deve ver a caixa normal (o Juntu lembrou da tela normal).
5. Em nenhum momento o Juntu deve ir para a tela cheia sozinho. Você deve ver a tela cheia só depois de tocar no ícone de expandir.

Resultado: não confirmado

#### J3-5. Gravação de voz, tela normal

1. Feche a tela da câmera. No editor, toque no botão "Roteiro" (voice.short.prompter pt-BR.json:612) ao lado do Gravar. Você deve ver a mesma folha "Teleprompter" (capture.prompter.title pt-BR.json:721), com o mesmo roteiro.
2. Ligue "Mostrar ao gravar sua voz" (voice.prompter.show pt-BR.json:738). Você deve ver a chave ligada.
3. Confira que o rótulo do tamanho ainda diz "Tamanho do texto: 14" (capture.prompter.size pt-BR.json:725 com 14) e toque em "Pronto" (capture.done pt-BR.json:642). Você deve ver a caixa de texto no alto do Short, no editor, com letra pequena.
4. Faça os passos 1 a 8 do J3-2 nesta caixa (tocar, tocar, deslizar para baixo, deslizar para cima, pausar e deslizar, continuar, barra de cima). Você deve ver o mesmo comportamento sobre o Short; um toque nunca inicia nem para o Short.
5. Toque no ícone de expandir no canto de cima, à direita, da caixa. Você deve ver o texto cobrir o Short inteiro.
6. Toque e deslize o texto ali. Você deve ver o texto pausar, continuar e se mover como antes; não há barra de cima.
7. Toque no ícone de recolher. Você deve ver a caixa normal de novo.

Resultado: não confirmado

#### J3-6. A tela cheia nunca é obrigatória (voz; D426.7)

1. Toque no ícone de expandir para o texto cobrir o Short. Você deve ver o texto em tela cheia.
2. Feche o Juntu de vez (arraste-o para fora dos apps recentes) e abra de novo. Você deve ver o texto abrir de novo cobrindo o Short inteiro (o Juntu lembra).
3. Toque no ícone de recolher. Você deve ver a caixa normal.
4. Toque em "Reproduzir" (app.play pt-BR.json:54). Você deve ver o Short tocar na tela normal do editor (a caixa de texto some enquanto o Short toca sem gravação); nada abre em tela cheia.
5. Toque em "Pausar" (app.pause pt-BR.json:52), feche o Juntu e abra de novo. Você deve ver a caixa normal.

Resultado: não confirmado

#### J3-7. Gravação de voz na prévia em tela cheia (J-IG-19, D426.5 Q5)

1. Toque em "Tela cheia" (fullscreen.open_short pt-BR.json:215) ao lado do Short. Você deve ver o Short ocupar a tela, a caixa de texto no alto dele e um botão vermelho de gravar ao lado do de reproduzir.
2. Faça os passos 1 a 8 do J3-2 no texto ali (tocar, deslizar, barra de cima). Você deve ver o mesmo comportamento; um toque no texto nunca reproduz nem pausa o Short.
3. Toque no ícone de expandir da caixa de texto, toque e deslize, e depois toque no ícone de recolher. Você deve ver o texto cobrir o Short e voltar; tocar e deslizar funcionam nos dois.
4. Toque no botão vermelho "Gravar" (voice.record pt-BR.json:602). Você deve ver o 3, 2, 1 (se "Contagem regressiva 3, 2, 1" (voice.count_first pt-BR.json:586) estiver ligada), depois "Gravando…" (voice.recording pt-BR.json:603), o Short tocando e o texto rolando.
5. Durante a gravação, toque no texto e depois deslize. Você deve ver o texto pausar, continuar e se mover, e a gravação continuar.
6. Toque no X no canto de cima, à direita. Você deve ver "Parar a gravação?" (capture.stop_ask.title pt-BR.json:690) com "Continuar gravando" (capture.stop_ask.keep pt-BR.json:691) e "Parar" (capture.stop_ask.stop pt-BR.json:692), por cima da tela cheia, e a gravação continuando.
7. Toque em "Continuar gravando" (capture.stop_ask.keep pt-BR.json:691). Você deve ver a pergunta fechar e a gravação continuar, ainda em tela cheia.
8. Use o Voltar do Android uma vez. Você deve ver "Parar a gravação?" (capture.stop_ask.title pt-BR.json:690) de novo; a gravação continua.
9. Toque em "Parar" (capture.stop_ask.stop pt-BR.json:692). Você deve ver a gravação terminar, a tela cheia continuar e o botão vermelho de gravar de volta.
10. Toque no X. Você deve ver o editor, com o novo clipe de voz na faixa de Voz.

Resultado: não confirmado

#### J3-8. Dividir um clipe de voz (J-VO-12, D426.12 Q7)

1. Com um clipe de voz de 4 s ou mais na faixa de Voz, toque nele. Você deve ver o clipe selecionado, o painel dele ("Gravação 1 de 1" ("Gravação {n} de {total}" (voice.take.position pt-BR.json:616))) e, embaixo, "Dividir" (editor.tool.split pt-BR.json:143) e "Aparar" (editor.tool.trim pt-BR.json:146). Com o celular em pé, só a faixa de Voz aparece debaixo da régua enquanto o painel está aberto.
2. Leve o cursor de reprodução para o meio do clipe de voz (arraste a linha do tempo). Você deve ver a linha do cursor sobre o clipe de voz.
3. Toque em "Dividir" (editor.tool.split pt-BR.json:143). Você deve ver dois clipes de voz que se encontram no cursor; o clipe de vídeo não é cortado.
4. Reproduza a partir de um pouco antes do corte. Você deve ouvir a voz passar pelo corte sem buraco, estalo ou salto.
5. Toque em "Desfazer" (editor.tool.undo pt-BR.json:147). Você deve ver um clipe de voz de novo; toque em "Refazer" (editor.tool.redo pt-BR.json:140): dois de novo.
6. Toque na régua no alto da linha do tempo (nada selecionado) e toque em "Dividir" (editor.tool.split pt-BR.json:143) com o cursor sobre o vídeo. Você deve ver o clipe de vídeo cortado, como antes, e os clipes de voz iguais. Toque em "Desfazer" (editor.tool.undo pt-BR.json:147).
7. Selecione uma metade, leve o cursor para fora dela e toque em "Dividir" (editor.tool.split pt-BR.json:143). Você deve ver o vídeo cortado, não a voz. Toque em "Desfazer" (editor.tool.undo pt-BR.json:147).

Resultado: não confirmado

#### J3-9. Aparar, mover e excluir uma metade (J-VO-12, D426.12 Q8)

1. Toque na metade da direita. Você deve ver a metade selecionada, com uma alça em cada borda.
2. Arraste a alça da direita para a esquerda. Você deve ver a metade ficar mais curta pelo fim; ela não fica menor que meio segundo.
3. Arraste a alça da direita para a direita até onde der. Você deve ver a metade parar no fim da gravação (ou no próximo clipe de voz, ou no fim do Short).
4. Toque em "Desfazer" (editor.tool.undo pt-BR.json:147). Você deve ver o tamanho de antes.
5. Arraste a alça da esquerda para a direita. Você deve ver o começo ir mais para a frente e o fim ficar no lugar.
6. Arraste o meio da metade selecionada para a direita. Você deve ver a metade se mover sozinha; a metade da esquerda fica no lugar.
7. Reproduza por cima das duas metades. Você deve ouvir cada metade tocar a sua parte da gravação, no novo lugar.
8. Toque na metade da esquerda e depois em "Excluir" (app.delete pt-BR.json:25) no painel dela. Você deve ver a metade da esquerda sumir e a da direita ficar onde estava.
9. Toque em "Desfazer" (editor.tool.undo pt-BR.json:147). Você deve ver a metade da esquerda de volta.

Resultado: não confirmado

#### J3-10. As gravações de uma metade (J-VO-12, D426.12 Q9)

1. Toque num clipe de voz que tem uma só gravação, depois em "Gravar de novo" (voice.rerecord pt-BR.json:605) no painel dele, e grave uma segunda gravação de mais ou menos o mesmo tamanho. Você deve ver "Gravação 2 de 2" ("Gravação {n} de {total}" (voice.take.position pt-BR.json:616)).
2. Divida esse clipe de voz no meio com "Dividir" (editor.tool.split pt-BR.json:143). Você deve ver duas metades, cada uma ainda com duas gravações.
3. Toque na metade da direita e depois na seta da esquerda ao lado de "Gravação 2 de 2" para escolher a gravação 1. Você deve ver "Gravação 1 de 2", e a metade da direita manter o lugar e o tamanho (ou ficar mais curta, se a gravação 1 terminar antes).
4. Reproduza por cima da metade da direita. Você deve ouvir o mesmo trecho da gravação 1 que fica debaixo da metade da direita, e não a gravação 1 desde o começo.
5. Toque em "Gravar de novo" (voice.rerecord pt-BR.json:605) na metade da direita e grave uma gravação curta. Você deve ver "Gravação 3 de 3" nessa metade, que agora toca a nova gravação desde o começo (como num clipe inteiro).
6. Na metade da direita, toque duas vezes na seta da esquerda para escolher a gravação 1. Você deve ver "Gravação 1 de 3", e a metade da direita de volta ao lugar e ao tamanho dela.
7. Reproduza por cima da metade da direita. Você deve ouvir o mesmo trecho da gravação 1 do passo 4 (a parte debaixo da metade da direita), e não a gravação 1 desde o começo.

Resultado: não confirmado

#### J3-11. A tela cheia no APK

1. No APK, abra a prévia em tela cheia com "Tela cheia" (fullscreen.open_short pt-BR.json:215). Você deve ver o Short ocupar o app, com a barra de status e a navegação do Android ainda visíveis (o WebView do Android não esconde as duas; isso é esperado, D426.5).
2. Feche com o X. Você deve ver o editor.

Resultado: não confirmado

### Verificações R1 a R9 do GS1 (login nativo do Google)

As telas do próprio Google (lista de contas, tela de consentimento, seletor de arquivos) são texto do Google, não do Juntu; elas são descritas, não citadas. As palavras dos menus do Android e do HyperOS também não são do Juntu.

#### R1. Google Play services

1. Abra Configurações > Apps > Gerenciar apps (nome não confirmado) e procure Google Play services (nome do Android; pode aparecer como Serviços do Google Play, nome não confirmado). Você deve ver o app nos resultados, instalado e ativado.
2. Só se ele estiver faltando: pare e avise o coordenador (o login nativo precisa dele). Você não deve precisar disto quando o passo 1 passou.

Resultado: não confirmado

#### R2. Conectar o YouTube (conta A)

1. Abra o Juntu (o APK novo já está instalado, Instalação; não instale de novo). Você deve ver o Juntu abrir como no fim da Instalação.
2. Toque em "Conectar ao YouTube" (youtube.connect pt-BR.json:622). Você deve ver a lista de contas do Google como uma tela do celular, não uma página dentro do Juntu.
3. Escolha a conta A. Você deve ver a tela de consentimento do Google mostrar o nome do app do projeto do Drive (plano do GS1, seção 2.3).
4. Permita as duas permissões do YouTube. Você deve ver "Enviando para {channel} ({account})" (youtube.connected_to pt-BR.json:625) ou "Enviando com {account}" (youtube.connected_account pt-BR.json:624), com a conta A.

Resultado: não confirmado

#### R3. Conectar o Google Drive (conta B)

1. Toque em "Conectar ao Google Drive" (drive.connect pt-BR.json:97). Você deve ver a lista de contas do Google como uma tela do celular.
2. Escolha a conta B (não a A) e permita. Você deve ver "Conectado como {email}" (drive.connected_as pt-BR.json:103) com B, e o YouTube ainda mostrando A.

Resultado: não confirmado

#### R4. Tokens depois de uma hora

1. Feche o Juntu (deslize para fora), espere mais de uma hora e abra de novo. Anote a hora. Você deve ver o Juntu abrir de novo (não confirmado: se o YouTube e o Google Drive aparecem como conectados).
2. Salve um Short no Drive. Anote a hora. Você deve ver nenhuma tela do Google, e o salvamento começar.
3. Toque em "Enviar para o YouTube" (upload.action pt-BR.json:547). Você deve ver a lista de contas do Google, como no iPad.
4. Escolha A. Você deve ver "Enviando para o YouTube… {percent}%" (upload.progress pt-BR.json:557).

Resultado: não confirmado

#### R5. Projetos do Drive feitos no iPad

1. Na folha do Google Drive ("Google Drive" (drive.title pt-BR.json:116)), abra "Projetos no Drive" (drive.projects pt-BR.json:119). Você deve ver os projetos feitos no iPad com a conta B (isso funciona porque `drive.file` pertence ao projeto do Drive).

Resultado: não confirmado

#### R6. Importar do Google Drive (seletor nativo)

1. Na Galeria, toque em "Google Drive" (import.google_drive pt-BR.json:268) ao lado de "Escolher arquivos" (app.choose_files pt-BR.json:13) (o botão só diz "Importar do Google Drive" (drive.import pt-BR.json:107) enquanto a Biblioteca está vazia; em "Neste celular" (gallery.phone pt-BR.json:243) o chip "Drive" (gallery.drive pt-BR.json:227) faz o mesmo). Você deve ver o seletor de arquivos do Google como uma tela do celular.
2. Escolha um vídeo e uma foto. Você deve ver os dois serem importados.
3. Abra o seletor de novo e aperte Voltar nele. Você deve ver nenhuma mensagem de erro.
4. Só se o seletor não abrir, olhe a Galeria. Você deve ver "O Google Drive não abriu. Confira sua conexão e tente de novo." (drive.picker_failed pt-BR.json:114).

Resultado: não confirmado

#### R7. Usar outra conta no Drive

1. Na folha do Drive, toque em "Usar outra conta do Google" (drive.switch_account pt-BR.json:115). Você deve ver a lista de contas do Google.
2. Escolha A. Você deve ver "Conectado como {email}" (drive.connected_as pt-BR.json:103) mostrar A.
3. Volte para B do mesmo jeito. Você deve ver "Conectado como {email}" (drive.connected_as pt-BR.json:103) mostrar B.

Resultado: não confirmado

#### R8. Desconectar o Drive, o YouTube fica

1. Toque em "Desconectar do Google Drive" (drive.disconnect pt-BR.json:104). Você deve ver a pergunta "Desconectar? Seus projetos continuam neste aparelho e no Drive. A sincronização para até você conectar de novo." (drive.disconnect.confirm pt-BR.json:105) seguida de "O YouTube continua conectado." (drive.disconnect.youtube_stays pt-BR.json:106), com "Cancelar" (app.cancel pt-BR.json:12) e "Desconectar do Google Drive" (drive.disconnect pt-BR.json:104).
2. Toque em "Desconectar do Google Drive" (drive.disconnect pt-BR.json:104) na pergunta. Você deve ver a pergunta fechar e "Conectar ao Google Drive" (drive.connect pt-BR.json:97) oferecido de novo (não confirmado).
3. Envie um Short para o YouTube. Você deve ver o envio funcionar ("Enviando para o YouTube… {percent}%" (upload.progress pt-BR.json:557)).
4. Toque em "Conectar ao Google Drive" (drive.connect pt-BR.json:97) e escolha B. Você deve ver a lista de contas e depois o Drive conectado com B.

Resultado: não confirmado

#### R9. Sem conexão

1. Ligue o modo avião. Você deve ver o ícone de avião na barra de status (não confirmado).
2. Toque em "Conectar ao Google Drive" (drive.connect pt-BR.json:97). Você deve ver "O login do Google não terminou. Tente de novo." (drive.connect.failed pt-BR.json:100) e o app sem travar.
3. Desligue o modo avião e toque em "Conectar ao Google Drive" (drive.connect pt-BR.json:97) de novo. Você deve ver a lista de contas e, depois de escolher B, "Conectado como {email}" (drive.connected_as pt-BR.json:103).

Resultado: não confirmado

### Notas já decididas (não são passos)

- **Os efeitos do Openverse e do Freesound não são usados.** Os 315 efeitos CC0 da Kenney atendem ao J-MU-8. Decidido (D407.18); nada a testar.
- **Passo 2 do J-DV-3 (pergunta em aberto, não é um passo no Redmi):** o teste da pilha gratuita de um só compositor, que o Daniel deixou "não decidido" (D366.13). Nada para fazer nem testar aqui. Pergunta para o Daniel: decidir se esse teste deve ser feito.

### Problemas baixos conhecidos (mantidos, sem correção)

- A Música na Galeria lista todos os arquivos de áudio do celular (sem o filtro IS_MUSIC), então mensagens de voz ou toques podem aparecer entre as músicas.
- As prévias dos efeitos precisam de internet na versão web (os efeitos em si ficam guardados offline depois de uma visita).
- O cache do worker da versão dist cresce quando a pasta dist/ é servida por http (nenhum deploy faz isso).
- O seletor web do Google não dá um evento de foco ao fechar (sem efeito ruim).
- O cache de miniaturas da Galeria nunca é limpo, e pode mostrar uma miniatura antiga depois que um item é editado no lugar.
- O pulo de seleção na linha do tempo se repete depois de arrastar.
- Tentar de novo depois de um "Mostrar mais" (gallery.show_more pt-BR.json:256) que falhou começa da página 1, e uma falha ao ler os álbuns aparece como falha da lista ("Não deu para ler as mídias do celular." (gallery.list_failed pt-BR.json:230)).
- A aba "Neste celular" (gallery.phone pt-BR.json:243) carrega itens enquanto a aba "Biblioteca" (app.library pt-BR.json:45) está à vista.
- Uma gravação de miniatura que falha pode deixar um arquivo temporário no cache de miniaturas.
- no iPad, se "Gravar" (voice.record pt-BR.json:602) não fizer nada depois de uma interrupção de áudio (ligação, Siri), recarregue o app
- O código Java da Galeria nunca rodou num aparelho (esta sessão é a primeira vez).

### Para responder

Para cada verificação: passou, ou o que você viu no lugar (uma captura de tela ajuda). Anote as horas do R4. Na verificação 49, deixe "não confirmado" para a transferência de celular para celular até ela ser testada. Responda a pergunta sobre o passo 2 do J-DV-3 (decidir ou deixar em aberto).
