// 絵文字セット
const emojis = ['📢', '🎯', '💡', '✨', '🔥', '💰', '🎉', '⏰', '🚀', '👍', '💪', '🎊'];

// フォーム送信処理
document.getElementById('couponForm').addEventListener('submit', function(e) {
    e.preventDefault();
    generateAnnouncements();
});

// 告知文面生成メイン関数
function generateAnnouncements() {
    const couponCode = document.getElementById('couponCode').value.trim();
    const startDateTime = document.getElementById('startDateTime').value;
    const courseTitle = document.getElementById('courseTitle').value.trim();
    const courseLink = document.getElementById('courseLink').value.trim();

    if (!couponCode || !startDateTime) {
        alert('クーポンコードと開始日時は必須項目です。');
        return;
    }

    // 開始日時から5日後の終了日時を計算
    const startDate = new Date(startDateTime);
    const endDate = new Date(startDate.getTime() + 5 * 24 * 60 * 60 * 1000);
    
    // 日時を日本語形式に変換
    const formatDateTime = (date) => {
        return `${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    };
    
    const startJP = formatDateTime(startDate);
    const endJP = formatDateTime(endDate);

    // SNS文面を生成
    generateSNSTexts(couponCode, startJP, endJP, courseTitle, courseLink);
    
    // スケジュールチェックリストを生成
    generateScheduleChecklist(startDate, endDate);
    
    // バナーを生成
    generateBanner(couponCode, startJP, endJP, courseTitle);

    // 結果セクションを表示
    document.getElementById('resultsSection').style.display = 'block';
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
}

// SNS文面生成
function generateSNSTexts(couponCode, startJP, endJP, courseTitle, courseLink) {
    const randomEmoji = () => emojis[Math.floor(Math.random() * emojis.length)];
    
    const courseText = courseTitle ? `「${courseTitle}」` : 'Udemy講座';
    const linkText = courseLink ? `\n\n講座リンク：${courseLink}` : '';
    
    // Twitter用文面
    const twitterText = `${randomEmoji()} 期間限定クーポン配布中！

${courseText}が特別価格で受講できます ${randomEmoji()}

${randomEmoji()} クーポンコード：${couponCode}
⏰ 期間：${startJP} 〜 ${endJP}${linkText}

お見逃しなく！
#Udemy #オンライン学習 #スキルアップ`;

    // note用文面
    const noteText = `## ${randomEmoji()} 期間限定！特別クーポンのお知らせ

いつもありがとうございます！
${courseText}の特別クーポンを配布いたします。

**クーポン情報 ${randomEmoji()}**
- コード：**${couponCode}**
- 開始：**${startJP}**
- 終了：**${endJP}**${courseLink ? `\n- 講座URL：${courseLink}` : ''}

この機会にぜひご活用ください！
質問やご不明な点がございましたら、お気軽にコメントでお知らせください。

${randomEmoji()} 皆様の学習を応援しています！`;

    // Instagram用文面
    const instagramText = `${randomEmoji()} 特別クーポン配布中 ${randomEmoji()}

${courseText}を特別価格で！

${randomEmoji()} クーポンコード
${couponCode}

⏰ 配布期間
${startJP} 〜 ${endJP}
${courseLink ? `\n🔗 講座はプロフィールリンクから` : ''}

ストーリーズでも告知予定です ${randomEmoji()}
この機会をお見逃しなく！

#Udemy #オンライン学習 #スキルアップ #期間限定 #クーポン #学習 #成長 #自己投資`;

    // 各テキストエリアに挿入
    document.getElementById('twitterText').textContent = twitterText;
    document.getElementById('noteText').textContent = noteText;
    document.getElementById('instagramText').textContent = instagramText;
}

// スケジュールチェックリスト生成
function generateScheduleChecklist(startDate, endDate) {
    // 各告知タイミングを計算
    const day1 = new Date(startDate); // 開始日
    const day3 = new Date(startDate.getTime() + 2 * 24 * 60 * 60 * 1000); // 3日目
    const day4 = new Date(endDate.getTime() - 24 * 60 * 60 * 1000); // 終了前日
    const finalDay = new Date(endDate); // 最終日

    const formatDateTime = (date) => {
        return `${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    };

    const checklist = [
        { date: formatDateTime(day1), task: 'クーポン配布開始の告知', platform: 'X・note・Instagram' },
        { date: formatDateTime(day3), task: '中間リマインド告知', platform: 'X・Instagram Stories' },
        { date: formatDateTime(day4), task: '終了前日の最終告知', platform: 'X・note・Instagram' },
        { date: formatDateTime(finalDay), task: 'クーポン終了', platform: '自動終了' }
    ];

    const checklistHTML = checklist.map((item, index) => `
        <div class="checklist-item">
            <input type="checkbox" id="check-${index}">
            <label for="check-${index}">
                <strong>${item.date}</strong> - ${item.task}
                <br><small>プラットフォーム: ${item.platform}</small>
            </label>
        </div>
    `).join('');

    document.getElementById('scheduleChecklist').innerHTML = checklistHTML;
}

// バナー生成
function generateBanner(couponCode, startJP, endJP, courseTitle) {
    const canvas = document.getElementById('bannerCanvas');
    const ctx = canvas.getContext('2d');
    
    // キャンバスサイズ設定（Instagram正方形サイズ）
    canvas.width = 600;
    canvas.height = 600;

    // 背景のグラデーション
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#FF9800');
    gradient.addColorStop(1, '#FF4081');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 白い背景の角丸四角形
    ctx.fillStyle = 'white';
    roundRect(ctx, 50, 100, canvas.width - 100, canvas.height - 200, 30);

    // テキスト設定
    ctx.fillStyle = '#333';
    ctx.textAlign = 'center';

    // タイトル
    ctx.font = 'bold 36px Arial, sans-serif';
    ctx.fillText('🎯 特別クーポン', canvas.width / 2, 180);

    // 講座名（ある場合）
    if (courseTitle) {
        ctx.font = 'bold 28px Arial, sans-serif';
        ctx.fillStyle = '#FF9800';
        wrapText(ctx, courseTitle, canvas.width / 2, 240, canvas.width - 120, 35);
    }

    // クーポンコード
    ctx.font = 'bold 48px Arial, sans-serif';
    ctx.fillStyle = '#FF4081';
    ctx.fillText(couponCode, canvas.width / 2, courseTitle ? 340 : 300);

    // 期間表示
    ctx.font = 'bold 20px Arial, sans-serif';
    ctx.fillStyle = '#666';
    ctx.fillText(`${startJP} ～ ${endJP}`, canvas.width / 2, courseTitle ? 390 : 350);

    // 装飾的な絵文字
    ctx.font = '40px Arial, sans-serif';
    ctx.fillText('💰', 120, 160);
    ctx.fillText('⏰', canvas.width - 120, 160);
    ctx.fillText('✨', 120, canvas.height - 140);
    ctx.fillText('🚀', canvas.width - 120, canvas.height - 140);

    // 下部のメッセージ
    ctx.font = 'bold 20px Arial, sans-serif';
    ctx.fillStyle = '#FF9800';
    ctx.fillText('お見逃しなく！', canvas.width / 2, canvas.height - 80);
}

// 角丸四角形描画関数
function roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
}

// テキスト折り返し関数
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split('');
    let line = '';
    let testLine = '';
    let metrics = null;
    let testWidth = 0;
    
    for (let n = 0; n < words.length; n++) {
        testLine = line + words[n];
        metrics = ctx.measureText(testLine);
        testWidth = metrics.width;
        
        if (testWidth > maxWidth && n > 0) {
            ctx.fillText(line, x, y);
            line = words[n];
            y += lineHeight;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line, x, y);
}

// クリップボードコピー機能
function copyToClipboard(elementId) {
    const text = document.getElementById(elementId).textContent;
    navigator.clipboard.writeText(text).then(() => {
        const button = event.target;
        button.classList.add('copied');
        button.textContent = '📋 コピー済み！';
        
        setTimeout(() => {
            button.classList.remove('copied');
            button.textContent = '📋 コピー';
        }, 2000);
    }).catch(err => {
        console.error('コピーに失敗しました:', err);
        alert('コピーに失敗しました。手動でコピーしてください。');
    });
}

// バナーダウンロード機能
document.getElementById('downloadBanner').addEventListener('click', function() {
    const canvas = document.getElementById('bannerCanvas');
    const link = document.createElement('a');
    link.download = 'udemy-coupon-banner.png';
    link.href = canvas.toDataURL();
    link.click();
});

// フォームリセット機能
function resetForm() {
    document.getElementById('couponForm').reset();
    document.getElementById('resultsSection').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// SNSシェア機能
function shareToTwitter() {
    const text = document.getElementById('twitterText').textContent;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
}

function shareToNote() {
    const text = document.getElementById('noteText').textContent;
    // noteの場合は、テキストをクリップボードにコピーして案内
    navigator.clipboard.writeText(text).then(() => {
        alert('note用の文面をクリップボードにコピーしました。\nnoteの記事作成画面で貼り付けてご利用ください。');
    }).catch(err => {
        console.error('コピーに失敗しました:', err);
        alert('コピーに失敗しました。手動でコピーしてください。');
    });
}

// 開始日時のデフォルト値を現在時刻に設定
window.addEventListener('load', function() {
    const now = new Date();
    // 現在時刻をローカル時間で設定
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const day = now.getDate().toString().padStart(2, '0');
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    
    const formattedDateTime = `${year}-${month}-${day}T${hours}:${minutes}`;
    document.getElementById('startDateTime').value = formattedDateTime;
});