/* Copyright (C) 2018-2026 Quopt IT Services B.V.
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Quopt-Commercial
 *
 * This file is part of ITR (ITR-webclient). It is dual licensed. You may use it
 * under the terms of:
 *   - the GNU Affero General Public License, version 3, as published by the
 *     Free Software Foundation (see the LICENSE file), or
 *   - a commercial licence agreement with Quopt IT Services B.V. (see LICENSING.md).
 *
 * This program is distributed in the hope that it will be useful, but WITHOUT
 * ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS
 * FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for details.
 */

// Draws a QR code on a <canvas> (CHG-002). Replaces QRious 4.0.2 (GPLv3) by qrcode-generator
// (MIT, js/qrcode-generator/) with the settings QRious used: 100 x 100 pixels, error correction
// level L, black on white, the code centred with the remaining pixels as margin.
function ITSDrawQRCode(canvas, value) {
    if (!canvas) return;
    var size = 100;
    qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
    var qr = qrcode(0, 'L');
    qr.addData(String(value));
    qr.make();
    var count = qr.getModuleCount();
    var cell = Math.max(1, Math.floor(size / count));
    var offset = Math.floor((size - cell * count) / 2);
    canvas.width = size;
    canvas.height = size;
    var context = canvas.getContext('2d');
    context.fillStyle = 'white';
    context.fillRect(0, 0, size, size);
    context.save();
    context.translate(offset, offset);
    qr.renderTo2dContext(context, cell);
    context.restore();
}
