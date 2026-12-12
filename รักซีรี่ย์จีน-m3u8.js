(function() {
    var myDomain = "https://meeplayer.com/hlsr2/";
    var extension = "master.m3u8";
    var sources = document.querySelectorAll('source.s1');

    sources.forEach(function(sourceTag) {
        var currentFile = sourceTag.getAttribute('src');
        if (currentFile && !currentFile.startsWith('http')) {
            // ลบ / นำหน้าถ้ามี เพื่อไม่ให้เป็น //
            var cleanFile = currentFile.replace(/^\/+/, '');

            // เติม .m3u8 เฉพาะกรณีที่ยังไม่มี (รองรับกรณีมี query string เช่น ?v=1 ด้วย)
            var parts = cleanFile.split('?');
            var fileName = parts[0];
            var queryString = parts.length > 1 ? '?' + parts.slice(1).join('?') : '';

            if (!fileName.toLowerCase().endsWith(extension)) {
                fileName += extension;
            }

            sourceTag.setAttribute('src', myDomain + fileName + queryString);
        }
    });
})();
