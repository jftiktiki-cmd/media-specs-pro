// Complete Media Specifications Database
const mediaSpecsDatabase = [
    // ==================== SOCIAL MEDIA PLATFORMS ====================
    {
        id: 1,
        name: 'Instagram',
        icon: '📷',
        category: 'social',
        specs: [
            { label: 'Feed Photo', value: '1080 × 1350 px, 1.91:1' },
            { label: 'Feed Video', value: '1080 × 1350 px, 16:9 (max 60min)' },
            { label: 'Stories', value: '1080 × 1920 px, 9:16' },
            { label: 'Reels', value: '1080 × 1920 px, 9:16, 15-90s' },
            { label: 'Carousel', value: '1080 × 1350 px per image' },
            { label: 'IGTV', value: '1080 × 1920 px (vertical), 1920 × 1080 px (horizontal)' },
            { label: 'Aspect Ratio', value: '1.91:1 (horizontal), 4:5 (vertical), 9:16 (full height)' },
            { label: 'Max File Size', value: '8MB (images), 4GB (video)' },
            { label: 'Video Bitrate', value: '3.5-5.5 Mbps' },
            { label: 'Audio Sample Rate', value: '48kHz' }
        ]
    },
    {
        id: 2,
        name: 'TikTok',
        icon: '🎵',
        category: 'social',
        specs: [
            { label: 'Video Dimensions', value: '1080 × 1920 px (9:16 portrait)' },
            { label: 'Video Duration', value: '15s to 10 minutes' },
            { label: 'File Format', value: 'MP4, MOV, MPEG, AVI, WMV, FLV, MKV' },
            { label: 'Maximum File Size', value: '287.6 MB' },
            { label: 'Video Bitrate', value: '5.5 Mbps (recommended)' },
            { label: 'Frame Rate', value: '24-60 fps' },
            { label: 'Audio Bitrate', value: '128 kbps' },
            { label: 'Audio Sample Rate', value: '48kHz' },
            { label: 'Codec', value: 'H.264 (video), AAC (audio)' },
            { label: 'Cover Image', value: '540 × 960 px' }
        ]
    },
    {
        id: 3,
        name: 'YouTube',
        icon: '📺',
        category: 'video',
        specs: [
            { label: 'Video Resolution', value: '1920 × 1080 px (1080p)' },
            { label: 'Aspect Ratio', value: '16:9 (recommended)' },
            { label: 'File Format', value: 'MP4, MOV, AVI, ASF, FLV, MKV, WebM, WMV' },
            { label: 'Codec', value: 'H.264 (video), AAC/MP3 (audio)' },
            { label: 'Maximum File Size', value: '256 GB' },
            { label: 'Duration', value: 'Up to 12 hours' },
            { label: 'Bitrate', value: '8 Mbps for 1080p, 35-45 Mbps for 4K' },
            { label: 'Frame Rate', value: '24, 25, 30, 48, 50, 60 fps' },
            { label: 'Thumbnail', value: '1280 × 720 px' },
            { label: 'Audio Bitrate', value: '128 kbps (minimum)' }
        ]
    },
    {
        id: 4,
        name: 'Facebook',
        icon: 'f',
        category: 'social',
        specs: [
            { label: 'Feed Image', value: '1200 × 628 px (16:8.33)' },
            { label: 'Feed Video', value: '1200 × 628 px, max 4GB, up to 120 min' },
            { label: 'Cover Photo', value: '820 × 462 px' },
            { label: 'Profile Picture', value: '170 × 170 px (minimum)' },
            { label: 'Carousel Image', value: '1080 × 1080 px' },
            { label: 'Video Bitrate', value: '5 Mbps (1080p)' },
            { label: 'Video Codec', value: 'H.264' },
            { label: 'Audio Codec', value: 'AAC (48 kHz)' },
            { label: 'Story Image', value: '1080 × 1920 px' },
            { label: 'Ads Image', value: '1080 × 1080 px (square), 1.91:1, 4:5' }
        ]
    },
    {
        id: 5,
        name: 'Twitter',
        icon: '𝕏',
        category: 'social',
        specs: [
            { label: 'Image', value: '1024 × 512 px (recommended)' },
            { label: 'Multiple Images', value: '1200 × 675 px per image' },
            { label: 'Video', value: '1920 × 1920 px (square), 1200 × 675 px (landscape)' },
            { label: 'Video Duration', value: 'Up to 2 hours 20 minutes' },
            { label: 'Maximum File Size', value: '15 MB (GIF), 15 MB (video)' },
            { label: 'Video Formats', value: 'MP4, MOV' },
            { label: 'Header Photo', value: '1500 × 500 px' },
            { label: 'Profile Photo', value: '400 × 400 px' },
            { label: 'Aspect Ratio', value: '16:9 (video), 1:1 (image)' },
            { label: 'Video Bitrate', value: '5 Mbps (recommended)' }
        ]
    },
    {
        id: 6,
        name: 'LinkedIn',
        icon: '💼',
        category: 'professional',
        specs: [
            { label: 'Feed Image', value: '1200 × 627 px' },
            { label: 'Feed Video', value: '1280 × 720 px (min), max 10GB' },
            { label: 'Article Cover', value: '1200 × 627 px' },
            { label: 'Profile Banner', value: '1500 × 500 px' },
            { label: 'Profile Photo', value: '400 × 400 px' },
            { label: 'Document', value: 'Up to 10MB PDF' },
            { label: 'Video Duration', value: 'Up to 10 minutes (free), no limit (premium)' },
            { label: 'Video Codec', value: 'H.264' },
            { label: 'Audio Bitrate', value: '128 kbps' },
            { label: 'Maximum Bitrate', value: '5000 kbps' }
        ]
    },
    {
        id: 7,
        name: 'Pinterest',
        icon: '📌',
        category: 'social',
        specs: [
            { label: 'Standard Pin', value: '1000 × 1500 px (2:3)' },
            { label: 'Square Pin', value: '1000 × 1000 px (1:1)' },
            { label: 'Video Pin', value: '1000 × 1500 px, max 15 min' },
            { label: 'Carousel Pin', value: '1000 × 1500 px per card' },
            { label: 'File Size', value: 'Up to 25 MB' },
            { label: 'Min Width', value: '600 px' },
            { label: 'Board Cover', value: '200 × 300 px' },
            { label: 'Profile Image', value: '200 × 200 px' },
            { label: 'Video Format', value: 'MP4, MOV' },
            { label: 'Video Bitrate', value: '4 Mbps' }
        ]
    },
    {
        id: 8,
        name: 'Snapchat',
        icon: '👻',
        category: 'social',
        specs: [
            { label: 'Story Snap', value: '1080 × 1920 px (9:16)' },
            { label: 'Spotlight Video', value: '1080 × 1920 px (9:16), 3-60 seconds' },
            { label: 'Ads Video', value: '1080 × 1920 px, 5-60 seconds' },
            { label: 'Maximum File Size', value: '32 MB' },
            { label: 'Video Format', value: 'MP4, MOV' },
            { label: 'Video Codec', value: 'H.264' },
            { label: 'Audio Codec', value: 'AAC' },
            { label: 'Frame Rate', value: '24-30 fps' },
            { label: 'Video Bitrate', value: '4000-6000 kbps' },
            { label: 'Thumbnail', value: '308 × 548 px' }
        ]
    },
    {
        id: 9,
        name: 'TikTok Shop',
        icon: '🛍️',
        category: 'social',
        specs: [
            { label: 'Product Image', value: '1080 × 1080 px' },
            { label: 'Product Video', value: '1080 × 1920 px (9:16), 5-60 seconds' },
            { label: 'Video Bitrate', value: '5.5 Mbps (recommended)' },
            { label: 'File Format', value: 'MP4, MOV' },
            { label: 'Max File Size', value: '100 MB' },
            { label: 'Frame Rate', value: '24-60 fps' },
            { label: 'Banner Image', value: '640 × 640 px' },
            { label: 'Thumbnail', value: '540 × 960 px' },
            { label: 'Audio Sample Rate', value: '48kHz' },
            { label: 'Aspect Ratio', value: '9:16 (vertical), 16:9 (horizontal)' }
        ]
    },
    {
        id: 10,
        name: 'WhatsApp',
        icon: '💬',
        category: 'social',
        specs: [
            { label: 'Channel Banner', value: '1920 × 1080 px' },
            { label: 'Product Image', value: '1080 × 1080 px' },
            { label: 'Broadcast Image', value: '1080 × 1080 px' },
            { label: 'Maximum File Size', value: '100 MB' },
            { label: 'Supported Formats', value: 'JPG, PNG, MP4, WebM' },
            { label: 'Video Duration', value: 'Up to 60 minutes' },
            { label: 'Audio Format', value: 'MP3, M4A, WAV, OGG' },
            { label: 'Document', value: 'PDF, DOCX, XLSX, PPTX (max 100MB)' },
            { label: 'Profile Photo', value: '320 × 320 px' },
            { label: 'Catalog Image', value: '1080 × 1080 px (min 500x500px)' }
        ]
    },
    {
        id: 11,
        name: 'Telegram',
        icon: '✈️',
        category: 'social',
        specs: [
            { label: 'Channel Photo', value: '1280 × 1280 px' },
            { label: 'Post Image', value: '1280 × 720 px (16:9)' },
            { label: 'Post Video', value: '1280 × 720 px, no size limit' },
            { label: 'Story Photo', value: '1080 × 1920 px (9:16)' },
            { label: 'Maximum File Size', value: '2GB (video)' },
            { label: 'Audio Format', value: 'MP3, WAV, M4A, OGG' },
            { label: 'Video Format', value: 'MP4, MOV, AVI, MKV, WebM' },
            { label: 'Thumbnail', value: '320 × 320 px' },
            { label: 'Group Photo', value: '640 × 640 px' },
            { label: 'Profile Photo', value: '640 × 640 px' }
        ]
    },
    {
        id: 12,
        name: 'Twitch',
        icon: '🎮',
        category: 'video',
        specs: [
            { label: 'Stream Resolution', value: '1920 × 1080 px (1080p60)' },
            { label: 'Recommended Bitrate', value: '6000 kbps (1080p60)' },
            { label: 'Channel Art', value: '1200 × 500 px' },
            { label: 'Panel Image', value: '320 × 100 px' },
            { label: 'Emote Size', value: '28 × 28 px, 56 × 56 px, 112 × 112 px' },
            { label: 'Thumbnail', value: '320 × 180 px' },
            { label: 'Category Banner', value: '285 × 380 px' },
            { label: 'Frame Rate', value: '30 fps or 60 fps' },
            { label: 'Audio Bitrate', value: '160 kbps' },
            { label: 'Codec', value: 'H.264 (video), AAC (audio)' }
        ]
    },
    {
        id: 13,
        name: 'Vimeo',
        icon: '🎬',
        category: 'video',
        specs: [
            { label: 'Video Resolution', value: '1920 × 1080 px (1080p) up to 8K' },
            { label: 'Aspect Ratio', value: '16:9 (recommended)' },
            { label: 'File Format', value: 'MP4, MOV, M4V, FLV, WMV, AVI, MKV, WebM' },
            { label: 'Maximum File Size', value: 'Unlimited (Pro)', 'Free': '500MB/week' },
            { label: 'Video Bitrate', value: '5-20 Mbps' },
            { label: 'Audio Bitrate', value: '128-320 kbps' },
            { label: 'Frame Rate', value: '23.976, 24, 25, 29.97, 30, 48, 50, 59.94, 60 fps' },
            { label: 'Storage', value: 'Unlimited (Pro), 500MB/week (Free)' },
            { label: 'Thumbnail', value: '1920 × 1080 px' },
            { label: 'Preview Video', value: '2 minutes recommended' }
        ]
    },
    {
        id: 14,
        name: 'Discord',
        icon: '💬',
        category: 'social',
        specs: [
            { label: 'Server Banner', value: '960 × 540 px (16:9)' },
            { label: 'Channel Icon', value: '512 × 512 px' },
            { label: 'Role Icon', value: '512 × 512 px' },
            { label: 'Custom Emoji', value: '128 × 128 px (max)' },
            { label: 'Sticker', value: '160 × 160 px to 320 × 320 px' },
            { label: 'Avatar', value: '128 × 128 px to 4096 × 4096 px' },
            { label: 'File Size Limit', value: '25 MB (Upload)' },
            { label: 'Video Upload', value: '100 MB (max)' },
            { label: 'Image Format', value: 'PNG, JPG, GIF, WebP' },
            { label: 'Video Format', value: 'MP4, MOV, WMV, FLV, WEBM' }
        ]
    },
    {
        id: 15,
        name: 'Reddit',
        icon: '🔴',
        category: 'social',
        specs: [
            { label: 'Post Image', value: '1200 × 628 px (16:8.33)' },
            { label: 'Video Post', value: '1280 × 720 px (16:9), max 1GB' },
            { label: 'Community Banner', value: '4000 × 215 px' },
            { label: 'Community Icon', value: '256 × 256 px' },
            { label: 'User Avatar', value: '512 × 512 px' },
            { label: 'Video Duration', value: 'Up to 15 minutes' },
            { label: 'Maximum File Size', value: '1GB (video)' },
            { label: 'Video Format', value: 'MP4' },
            { label: 'Aspect Ratio', value: '16:9 (recommended)' },
            { label: 'Thumbnail', value: '120 × 90 px' }
        ]
    },
    {
        id: 16,
        name: 'BeReal',
        icon: '⏰',
        category: 'social',
        specs: [
            { label: 'Photo Format', value: '2048 × 1536 px (dual camera)' },
            { label: 'Video Format', value: '1920 × 1080 px' },
            { label: 'Max File Size', value: '10 MB (image), 50 MB (video)' },
            { label: 'Time Limit', value: '2 minutes (from notification)' },
            { label: 'Video Duration', value: 'Up to 30 seconds' },
            { label: 'Image Compression', value: 'Optimized by app' },
            { label: 'Aspect Ratio', value: '4:3 (native)' },
            { label: 'Upload Frequency', value: 'Once per day' },
            { label: 'Memory Photos', value: '1080 × 810 px' },
            { label: 'Profile Photo', value: '512 × 512 px' }
        ]
    },
    {
        id: 17,
        name: 'Mastodon',
        icon: '🐘',
        category: 'social',
        specs: [
            { label: 'Post Image', value: '1200 × 630 px (preferred)' },
            { label: 'Avatar', value: '400 × 400 px (recommended)' },
            { label: 'Header Image', value: '1500 × 500 px' },
            { label: 'Maximum File Size', value: '10 MB (image), 40 MB (video)' },
            { label: 'Video Format', value: 'MP4, WebM' },
            { label: 'Audio Format', value: 'MP3, OGG, WAV' },
            { label: 'Image Format', value: 'PNG, JPG, GIF, WebP' },
            { label: 'Media Alt Text', value: 'Strongly recommended' },
            { label: 'Aspect Ratio', value: '1:1 (square) to 16:9 (landscape)' },
            { label: 'Video Bitrate', value: '1000-5000 kbps' }
        ]
    }
];

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = mediaSpecsDatabase;
}
