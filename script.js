// 全局变量
let currentUser = {
    id: 'user123',
    name: '张三',
    membership: 'free',
    avatar: 'https://via.placeholder.com/40'
};

let selectedFiles = [];
let isConverting = false;

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// 初始化应用
function initializeApp() {
    setupEventListeners();
    loadUserData();
    updateUI();
}

// 设置事件监听器
function setupEventListeners() {
    // 文件选择
    const fileInput = document.getElementById('fileInput');
    if (fileInput) {
        fileInput.addEventListener('change', handleFileSelect);
    }

    // 拖拽上传
    const uploadArea = document.getElementById('uploadArea');
    if (uploadArea) {
        uploadArea.addEventListener('dragover', handleDragOver);
        uploadArea.addEventListener('drop', handleDrop);
        uploadArea.addEventListener('dragleave', handleDragLeave);
    }

    // 格式选择
    const formatOptions = document.querySelectorAll('.format-option');
    formatOptions.forEach(option => {
        option.addEventListener('click', () => selectFormat(option));
    });

    // 质量选择
    const qualityOptions = document.querySelectorAll('.quality-option');
    qualityOptions.forEach(option => {
        option.addEventListener('click', () => selectQuality(option));
    });

    // 复选框事件
    setupCheckboxEvents();

    // 音量滑块
    const volumeRange = document.querySelector('.volume-range');
    if (volumeRange) {
        volumeRange.addEventListener('input', updateVolumeValue);
    }

    // 搜索功能
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // 筛选功能
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => selectFilter(tab));
    });

    // 排序功能
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }
}

// 文件选择功能
function chooseFile() {
    const fileInput = document.getElementById('fileInput');
    if (fileInput) {
        fileInput.click();
    }
}

function chooseFromChat() {
    // 模拟从微信聊天记录选择文件
    showToast('正在打开微信聊天记录...', 'info');
    setTimeout(() => {
        showToast('请从聊天记录中选择视频文件', 'info');
    }, 1000);
}

function handleFileSelect(event) {
    const files = event.target.files;
    if (files.length > 0) {
        processFiles(files);
    }
}

function handleDragOver(event) {
    event.preventDefault();
    const uploadArea = document.getElementById('uploadArea');
    if (uploadArea) {
        uploadArea.classList.add('dragover');
    }
}

function handleDrop(event) {
    event.preventDefault();
    const uploadArea = document.getElementById('uploadArea');
    if (uploadArea) {
        uploadArea.classList.remove('dragover');
    }
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        processFiles(files);
    }
}

function handleDragLeave(event) {
    event.preventDefault();
    const uploadArea = document.getElementById('uploadArea');
    if (uploadArea) {
        uploadArea.classList.remove('dragover');
    }
}

// 处理文件
function processFiles(files) {
    const file = files[0];
    
    // 检查文件类型
    if (!isValidVideoFile(file)) {
        showToast('请选择有效的视频文件', 'error');
        return;
    }
    
    // 检查文件大小
    if (!checkFileSize(file)) {
        showToast('文件大小超出限制', 'error');
        return;
    }
    
    // 上传文件
    uploadFile(file);
}

// 验证视频文件
function isValidVideoFile(file) {
    const validTypes = ['video/mp4', 'video/avi', 'video/mov', 'video/mkv', 'video/flv'];
    return validTypes.includes(file.type);
}

// 检查文件大小
function checkFileSize(file) {
    const maxSize = currentUser.membership === 'free' ? 50 * 1024 * 1024 : 500 * 1024 * 1024; // 50MB or 500MB
    return file.size <= maxSize;
}

// 上传文件
function uploadFile(file) {
    showToast('正在上传文件...', 'info');
    
    // 模拟上传过程
    setTimeout(() => {
        showToast('文件上传成功', 'success');
        
        // 跳转到转换页面
        if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
            window.location.href = 'convert.html';
        }
    }, 2000);
}

// 格式选择
function selectFormat(option) {
    // 移除其他选项的active类
    const formatOptions = document.querySelectorAll('.format-option');
    formatOptions.forEach(opt => opt.classList.remove('active'));
    
    // 添加active类到选中的选项
    option.classList.add('active');
    
    // 更新转换按钮文本
    updateConvertButton();
}

// 质量选择
function selectQuality(option) {
    // 检查是否为会员功能
    if (option.classList.contains('premium') && currentUser.membership === 'free') {
        showToast('此功能需要会员权限', 'warning');
        return;
    }
    
    // 移除其他选项的active类
    const qualityOptions = document.querySelectorAll('.quality-option');
    qualityOptions.forEach(opt => opt.classList.remove('active'));
    
    // 添加active类到选中的选项
    option.classList.add('active');
}

// 设置复选框事件
function setupCheckboxEvents() {
    const timeRangeCheckbox = document.getElementById('timeRange');
    const volumeAdjustCheckbox = document.getElementById('volumeAdjust');
    const noiseReductionCheckbox = document.getElementById('noiseReduction');
    
    if (timeRangeCheckbox) {
        timeRangeCheckbox.addEventListener('change', toggleTimeRange);
    }
    
    if (volumeAdjustCheckbox) {
        volumeAdjustCheckbox.addEventListener('change', toggleVolumeAdjust);
    }
    
    if (noiseReductionCheckbox) {
        noiseReductionCheckbox.addEventListener('change', toggleNoiseReduction);
    }
}

// 切换时间区间设置
function toggleTimeRange() {
    const timeRangeGroup = document.getElementById('timeRangeGroup');
    const checkbox = document.getElementById('timeRange');
    
    if (checkbox.checked) {
        timeRangeGroup.style.display = 'block';
    } else {
        timeRangeGroup.style.display = 'none';
    }
}

// 切换音量调节设置
function toggleVolumeAdjust() {
    const volumeGroup = document.getElementById('volumeGroup');
    const checkbox = document.getElementById('volumeAdjust');
    
    if (checkbox.checked) {
        volumeGroup.style.display = 'block';
    } else {
        volumeGroup.style.display = 'none';
    }
}

// 切换降噪处理
function toggleNoiseReduction() {
    const checkbox = document.getElementById('noiseReduction');
    
    if (checkbox.checked && currentUser.membership === 'free') {
        showToast('降噪处理需要会员权限', 'warning');
        checkbox.checked = false;
    }
}

// 更新音量值显示
function updateVolumeValue(event) {
    const value = event.target.value;
    const volumeValue = document.querySelector('.volume-value');
    if (volumeValue) {
        volumeValue.textContent = value + 'dB';
    }
}

// 开始转换
function startConvert() {
    if (isConverting) {
        return;
    }
    
    // 检查用户权限
    if (!checkUserPermission()) {
        return;
    }
    
    isConverting = true;
    
    // 显示进度区域
    const progressSection = document.getElementById('progressSection');
    const convertBtn = document.getElementById('convertBtn');
    
    if (progressSection) {
        progressSection.style.display = 'block';
    }
    
    if (convertBtn) {
        convertBtn.disabled = true;
        convertBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 转换中...';
    }
    
    // 模拟转换过程
    simulateConversion();
}

// 检查用户权限
function checkUserPermission() {
    // 这里可以添加更复杂的权限检查逻辑
    return true;
}

// 模拟转换过程
function simulateConversion() {
    let progress = 0;
    const progressFill = document.querySelector('.progress-fill');
    const progressPercentage = document.querySelector('.progress-percentage');
    const progressStatus = document.querySelector('.progress-status');
    
    const interval = setInterval(() => {
        progress += Math.random() * 10;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            completeConversion();
        }
        
        if (progressFill) {
            progressFill.style.width = progress + '%';
        }
        
        if (progressPercentage) {
            progressPercentage.textContent = Math.round(progress) + '%';
        }
        
        // 更新状态文本
        if (progressStatus) {
            if (progress < 30) {
                progressStatus.textContent = '正在分析文件...';
            } else if (progress < 60) {
                progressStatus.textContent = '正在提取音频...';
            } else if (progress < 90) {
                progressStatus.textContent = '正在编码...';
            } else {
                progressStatus.textContent = '正在完成...';
            }
        }
    }, 500);
}

// 完成转换
function completeConversion() {
    isConverting = false;
    
    // 隐藏进度区域
    const progressSection = document.getElementById('progressSection');
    if (progressSection) {
        progressSection.style.display = 'none';
    }
    
    // 显示结果区域
    const resultSection = document.getElementById('resultSection');
    if (resultSection) {
        resultSection.style.display = 'block';
    }
    
    // 重置转换按钮
    const convertBtn = document.getElementById('convertBtn');
    if (convertBtn) {
        convertBtn.disabled = false;
        convertBtn.innerHTML = '<i class="fas fa-play"></i> 开始转换';
    }
    
    showToast('转换完成！', 'success');
}

// 取消转换
function cancelConvert() {
    isConverting = false;
    
    // 隐藏进度区域
    const progressSection = document.getElementById('progressSection');
    if (progressSection) {
        progressSection.style.display = 'none';
    }
    
    // 重置转换按钮
    const convertBtn = document.getElementById('convertBtn');
    if (convertBtn) {
        convertBtn.disabled = false;
        convertBtn.innerHTML = '<i class="fas fa-play"></i> 开始转换';
    }
    
    showToast('转换已取消', 'info');
}

// 下载文件
function downloadFile() {
    showToast('正在准备下载...', 'info');
    setTimeout(() => {
        showToast('下载开始', 'success');
    }, 1000);
}

// 播放预览
function playPreview() {
    showToast('正在加载音频预览...', 'info');
    setTimeout(() => {
        showToast('音频预览已开始', 'success');
    }, 1000);
}

// 分享文件
function shareFile() {
    showToast('正在生成分享链接...', 'info');
    setTimeout(() => {
        showToast('分享链接已生成', 'success');
    }, 1000);
}

// 保存设置
function saveSettings() {
    showToast('设置已保存', 'success');
}

// 搜索功能
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    const fileItems = document.querySelectorAll('.file-item');
    
    fileItems.forEach(item => {
        const fileName = item.querySelector('.file-name').textContent.toLowerCase();
        if (fileName.includes(searchTerm)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// 清除搜索
function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = '';
        handleSearch({ target: { value: '' } });
    }
}

// 筛选功能
function selectFilter(tab) {
    // 移除其他标签的active类
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(t => t.classList.remove('active'));
    
    // 添加active类到选中的标签
    tab.classList.add('active');
    
    const filter = tab.dataset.filter;
    filterFiles(filter);
}

// 筛选文件
function filterFiles(filter) {
    const fileItems = document.querySelectorAll('.file-item');
    
    fileItems.forEach(item => {
        const fileType = item.dataset.type;
        const isFavorite = item.dataset.favorite === 'true';
        
        let show = false;
        
        switch (filter) {
            case 'all':
                show = true;
                break;
            case 'video':
                show = fileType === 'video';
                break;
            case 'audio':
                show = fileType === 'audio';
                break;
            case 'favorite':
                show = isFavorite;
                break;
        }
        
        item.style.display = show ? 'flex' : 'none';
    });
}

// 排序功能
function handleSort(event) {
    const sortBy = event.target.value;
    sortFiles(sortBy);
}

// 排序文件
function sortFiles(sortBy) {
    const filesList = document.getElementById('filesList');
    const fileItems = Array.from(filesList.children);
    
    fileItems.sort((a, b) => {
        switch (sortBy) {
            case 'date-desc':
                return new Date(b.querySelector('.file-date').textContent) - new Date(a.querySelector('.file-date').textContent);
            case 'date-asc':
                return new Date(a.querySelector('.file-date').textContent) - new Date(b.querySelector('.file-date').textContent);
            case 'name-asc':
                return a.querySelector('.file-name').textContent.localeCompare(b.querySelector('.file-name').textContent);
            case 'name-desc':
                return b.querySelector('.file-name').textContent.localeCompare(a.querySelector('.file-name').textContent);
            case 'size-desc':
                return parseFileSize(b.querySelector('.file-size').textContent) - parseFileSize(a.querySelector('.file-size').textContent);
            default:
                return 0;
        }
    });
    
    // 重新添加排序后的元素
    fileItems.forEach(item => filesList.appendChild(item));
}

// 解析文件大小
function parseFileSize(sizeStr) {
    const size = parseFloat(sizeStr);
    if (sizeStr.includes('GB')) return size * 1024 * 1024 * 1024;
    if (sizeStr.includes('MB')) return size * 1024 * 1024;
    if (sizeStr.includes('KB')) return size * 1024;
    return size;
}

// 文件操作功能
function playFile(button) {
    const fileItem = button.closest('.file-item');
    const fileName = fileItem.querySelector('.file-name').textContent;
    showToast(`正在播放: ${fileName}`, 'info');
}

function downloadFile(button) {
    const fileItem = button.closest('.file-item');
    const fileName = fileItem.querySelector('.file-name').textContent;
    showToast(`正在下载: ${fileName}`, 'info');
}

function shareFile(button) {
    const fileItem = button.closest('.file-item');
    const fileName = fileItem.querySelector('.file-name').textContent;
    showToast(`正在分享: ${fileName}`, 'info');
}

function editFile(button) {
    const fileItem = button.closest('.file-item');
    const fileName = fileItem.querySelector('.file-name').textContent;
    showToast(`正在编辑: ${fileName}`, 'info');
}

function deleteFile(button) {
    const fileItem = button.closest('.file-item');
    const fileName = fileItem.querySelector('.file-name').textContent;
    
    if (confirm(`确定要删除文件 "${fileName}" 吗？`)) {
        fileItem.remove();
        showToast(`已删除: ${fileName}`, 'success');
    }
}

function convertFile(button) {
    const fileItem = button.closest('.file-item');
    const fileName = fileItem.querySelector('.file-name').textContent;
    showToast(`正在转换: ${fileName}`, 'info');
    setTimeout(() => {
        window.location.href = 'convert.html';
    }, 1000);
}

function previewFile(button) {
    const fileItem = button.closest('.file-item');
    const fileName = fileItem.querySelector('.file-name').textContent;
    showToast(`正在预览: ${fileName}`, 'info');
}

// 批量操作功能
function batchDownload() {
    const selectedCount = document.getElementById('selectedCount');
    const count = parseInt(selectedCount.textContent);
    showToast(`正在批量下载 ${count} 个文件`, 'info');
}

function batchConvert() {
    const selectedCount = document.getElementById('selectedCount');
    const count = parseInt(selectedCount.textContent);
    showToast(`正在批量转换 ${count} 个文件`, 'info');
}

function batchDelete() {
    const selectedCount = document.getElementById('selectedCount');
    const count = parseInt(selectedCount.textContent);
    
    if (confirm(`确定要删除选中的 ${count} 个文件吗？`)) {
        showToast(`已删除 ${count} 个文件`, 'success');
        cancelSelection();
    }
}

function cancelSelection() {
    const batchActions = document.getElementById('batchActions');
    if (batchActions) {
        batchActions.style.display = 'none';
    }
    
    // 移除所有选中状态
    const selectedItems = document.querySelectorAll('.file-item.selected');
    selectedItems.forEach(item => item.classList.remove('selected'));
}

// 个人中心功能
function editAvatar() {
    showToast('正在打开头像编辑...', 'info');
}

function upgradeMembership() {
    showToast('正在跳转到会员升级页面...', 'info');
    setTimeout(() => {
        window.location.href = 'membership.html';
    }, 1000);
}

function clearCache() {
    showToast('正在清理缓存...', 'info');
    setTimeout(() => {
        showToast('缓存清理完成', 'success');
    }, 2000);
}

function exportData() {
    showToast('正在导出数据...', 'info');
    setTimeout(() => {
        showToast('数据导出完成', 'success');
    }, 2000);
}

function backupFiles() {
    showToast('正在备份文件...', 'info');
    setTimeout(() => {
        showToast('文件备份完成', 'success');
    }, 2000);
}

function shareApp() {
    showToast('正在生成分享链接...', 'info');
    setTimeout(() => {
        showToast('分享链接已生成', 'success');
    }, 1000);
}

function logout() {
    if (confirm('确定要退出登录吗？')) {
        showToast('正在退出登录...', 'info');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    }
}

// 工具函数
function showToast(message, type = 'info') {
    // 创建toast元素
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-${getToastIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // 添加样式
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border-radius: 8px;
        padding: 12px 16px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // 添加到页面
    document.body.appendChild(toast);
    
    // 显示动画
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

function getToastIcon(type) {
    switch (type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

function updateUI() {
    // 更新用户信息显示
    updateUserInfo();
    
    // 更新会员状态
    updateMembershipStatus();
}

function updateUserInfo() {
    const userName = document.querySelector('.user-name');
    if (userName) {
        userName.textContent = currentUser.name;
    }
    
    const userAvatar = document.querySelector('.user-avatar img');
    if (userAvatar) {
        userAvatar.src = currentUser.avatar;
    }
}

function updateMembershipStatus() {
    const membershipBadges = document.querySelectorAll('.membership-badge');
    membershipBadges.forEach(badge => {
        badge.className = `membership-badge ${currentUser.membership}`;
        badge.innerHTML = `
            <i class="fas fa-${currentUser.membership === 'premium' ? 'crown' : 'user'}"></i>
            <span>${currentUser.membership === 'premium' ? '会员用户' : '免费用户'}</span>
        `;
    });
}

function loadUserData() {
    // 这里可以从localStorage或API加载用户数据
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    }
}

// 页面特定的初始化函数
function showHelp() {
    showToast('正在打开帮助页面...', 'info');
}

function showFilter() {
    showToast('筛选功能已激活', 'info');
}

function showSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.focus();
    }
}

function showSettings() {
    showToast('正在打开设置页面...', 'info');
}

// 导出函数供HTML调用
window.chooseFile = chooseFile;
window.chooseFromChat = chooseFromChat;
window.startConvert = startConvert;
window.cancelConvert = cancelConvert;
window.downloadFile = downloadFile;
window.playPreview = playPreview;
window.shareFile = shareFile;
window.saveSettings = saveSettings;
window.clearSearch = clearSearch;
window.playFile = playFile;
window.downloadFile = downloadFile;
window.shareFile = shareFile;
window.editFile = editFile;
window.deleteFile = deleteFile;
window.convertFile = convertFile;
window.previewFile = previewFile;
window.batchDownload = batchDownload;
window.batchConvert = batchConvert;
window.batchDelete = batchDelete;
window.cancelSelection = cancelSelection;
window.editAvatar = editAvatar;
window.upgradeMembership = upgradeMembership;
window.clearCache = clearCache;
window.exportData = exportData;
window.backupFiles = backupFiles;
window.shareApp = shareApp;
window.logout = logout;
window.showHelp = showHelp;
window.showFilter = showFilter;
window.showSearch = showSearch;
window.showSettings = showSettings; 