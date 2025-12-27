// 页面加载完成后执行
window.onload = function() {

    // 更新导航栏显示
    updateNavigation();
    
    // 设置个人中心点击事件
    setupPersonalCenter();
    
    // 设置搜索功能
    setupSearch();
    
    // 初始化轮播图和其他功能
    initBanner();
};

// 检查登录状态并更新导航栏
function updateNavigation() {
    var loginLink = document.querySelector('.action .login');
    if (loginLink) {
        // 检查是否已登录
        var isLoggedIn = localStorage.getItem('sony_logged_in') === 'true';
        var username = localStorage.getItem('sony_username');
        
        if (isLoggedIn && username) {
            // 已登录，显示个人中心
            loginLink.textContent = '个人中心';
            loginLink.href = '#'; // 暂时用#，以后可以改成个人中心页面
        } else {
            // 未登录，显示登录/注册
            loginLink.textContent = '登录/注册';
            loginLink.href = './login.html';
        }
    }
}

// 设置个人中心点击事件
function setupPersonalCenter() {
    var loginLink = document.querySelector('.action .login');
    if (loginLink && loginLink.textContent === '个人中心') {
        loginLink.onclick = function(e) {
            e.preventDefault();
            // 显示用户信息和退出选项
            var username = localStorage.getItem('sony_username');
            // var userData = JSON.parse(localStorage.getItem('sony_user') || '{}');
            
            var confirmLogout = confirm(username + '，欢迎回来！\n\n是否要退出登录？');
            if (confirmLogout) {
                logoutUser();
            }
        };
    }
}

// 退出登录功能
function logoutUser() {
    // 清除所有登录相关数据
    localStorage.removeItem('sony_logged_in');
    localStorage.removeItem('sony_user');
    localStorage.removeItem('sony_username');
    
    // 刷新页面以更新导航栏显示
    location.reload();
}

// 搜索功能
function setupSearch() {
    var searchForm = document.querySelector('.action form');
    var searchInput = searchForm.querySelector('input[type="text"]');
    var searchButton = searchForm.querySelector('.icon-search');
    
    if (!searchForm || !searchInput) return;
    
    // 搜索函数
    function performSearch(searchTerm) {
        if (!searchTerm.trim()) {
            alert('请输入搜索关键词');
            return;
        }
        
        // 模拟产品数据（实际项目中应该从服务器获取）
        var products = [
            // 新品推荐产品
            { name: 'Alpha 9 III', description: '新一代速度旗舰 全画幅微单™数码相机', price: 'RMB 44,999', category: '新品推荐' },
            { name: 'SEL300F28GM', description: '超远摄定焦G大师镜头', price: 'RMB 45,999', category: '新品推荐' },
            { name: 'ECM-S1', description: '新概念无线直播麦克风', price: 'RMB 2,899', category: '新品推荐' },
            { name: 'ECM-W3/W3S', description: '无线领夹麦克风', price: 'RMB 2,399起', category: '新品推荐' },
            { name: 'A95L 系列', description: '画谛系列 旗舰电视 量子点OLED电视', price: 'RMB 29,999', category: '新品推荐' },
            { name: 'Xperia 1 V', description: '影像由"芯" 索尼首款电影感影像手机', price: 'RMB 8,499起', category: '新品推荐' },
            { name: 'C-80', description: '延续传奇 醇音呈现 电容麦克风', price: 'RMB 3,990', category: '新品推荐' },
            { name: 'SRS-NS7R', description: '可穿戴的私人影院 颈挂式蓝牙音箱', price: 'RMB 1,999', category: '新品推荐' },
            
            // 热力推荐产品
            { name: 'Alpha 7R V', description: '全画幅微单™双影像画质旗舰', price: 'RMB 23,999.00', category: '热力推荐' },
            { name: 'Alpha 7 IV', description: '索尼全画幅微单™新基准', price: 'RMB 15,999.00', category: '热力推荐' },
            { name: 'ZV-E1', description: '全画幅Vlog旗舰相机 白色', price: 'RMB 14,999.00', category: '热力推荐' },
            { name: 'FE 24-70mm F2.8 GM II', description: '新一代全画幅标准变焦G大师镜头', price: 'RMB 13,999.00', category: '热力推荐' },
            { name: 'FE 50mm F1.2 GM', description: '全画幅大光圈定焦G大师镜头', price: 'RMB 14,799.00', category: '热力推荐' },
            { name: 'FE PZ 16-35mm F4 G', description: '全画幅广角电动变焦F4恒定光圈G镜头', price: 'RMB 7,799.00', category: '热力推荐' },
            
            // 猜你喜欢产品
            { name: 'ZV-1M2', description: '超广角变焦Vlog相机 白色', price: 'RMB 5,099.00', category: '猜你喜欢' },
            { name: 'DSC-RX100M7', description: '黑卡®数码相机', price: 'RMB 7,999.00', category: '猜你喜欢' },
            { name: 'LinkBuds', description: '真无线耳机 白', price: 'RMB 769.00', category: '猜你喜欢' },
            { name: 'HT-AX7', description: '积木音响', price: 'RMB 3,990.00', category: '猜你喜欢' },
            { name: 'UBP-X700', description: 'Ultra HD Blu-ray™/DVD播放器', price: 'RMB 2,590.00', category: '猜你喜欢' },
            
            // 其他相关产品
            { name: '相机镜头配件', description: '各类相机镜头相关配件', category: '数码配件' },
            { name: '家庭影音配件', description: '家庭影音设备配件', category: '数码配件' },
            { name: '手机配件', description: '手机相关配件', category: '数码配件' },
            { name: '专业摄像机', description: '专业级摄像设备', category: '专业产品' },
            { name: '广播和制作', description: '广播级制作设备', category: '专业产品' },
            { name: '专业显示', description: '专业级显示设备', category: '专业产品' }
        ];
        
        // 过滤产品（不区分大小写）
        searchTerm = searchTerm.toLowerCase();
        var results = products.filter(function(product) {
            return product.name.toLowerCase().includes(searchTerm) || 
                   product.description.toLowerCase().includes(searchTerm) ||
                   product.category.toLowerCase().includes(searchTerm);
        });
        
        // 显示搜索结果
        if (results.length > 0) {
            var resultMessage = '搜索 "' + searchTerm + '" 找到 ' + results.length + ' 个结果：\n\n';
            results.forEach(function(product, index) {
                resultMessage += (index + 1) + '. ' + product.name + '\n';
                resultMessage += '   描述：' + product.description + '\n';
                if (product.price) {
                    resultMessage += '   价格：' + product.price + '\n';
                }
                resultMessage += '   分类：' + product.category + '\n\n';
            });
            
            // 在实际项目中，这里应该跳转到搜索结果页面
            // 暂时用弹窗显示结果
            alert(resultMessage);
            
            // 可以添加跳转到搜索结果页面的代码
            // window.location.href = './search.html?q=' + encodeURIComponent(searchTerm);
        } else {
            alert('抱歉，没有找到与 "' + searchTerm + '" 相关的产品。\n\n请尝试其他关键词。');
        }
    }
    
    // 表单提交事件
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var searchTerm = searchInput.value.trim();
        performSearch(searchTerm);
    });
    
    // 搜索按钮点击事件
    searchButton.addEventListener('click', function(e) {
        e.preventDefault();
        var searchTerm = searchInput.value.trim();
        performSearch(searchTerm);
    });
    
    // 回车键搜索
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            var searchTerm = searchInput.value.trim();
            performSearch(searchTerm);
        }
    });
}

// 初始化轮播图功能
function initBanner() {
    var bannerImg = document.getElementsByClassName('bannerImg')[0];
    var prevBtn = document.getElementsByClassName('prev-btn')[0];
    var nextBtn = document.getElementsByClassName('next-btn')[0];
    var dots = document.getElementsByClassName('dot');

    if (!bannerImg) return; // 如果没有轮播图元素，直接返回

    // 现在总共有6张图片：0-5
    // 索引安排：0:复制最后一张, 1:banner0, 2:banner1, 3:banner2, 4:banner3, 5:复制第一张
    var currentIndex = 1; // 从真正的第一张开始（索引1）
    var isAnimating = false;
    var timer;

    // 初始化位置
    bannerImg.style.left = '-1400px'; // 显示索引1的图片

    // 更新轮播位置
    function updateBanner() {
        bannerImg.style.left = (-currentIndex * 1400) + 'px';
        updateDots();
    }

    // 更新指示点
    function updateDots() {
        var dotIndex = currentIndex - 1;
        if (dotIndex === 4) dotIndex = 0; // 如果显示复制的那张，对应第一张
        if (dotIndex === -1) dotIndex = 3; // 如果显示复制的那张，对应最后一张
        
        for (var i = 0; i < dots.length; i++) {
            if (i === dotIndex) {
                dots[i].classList.add('active');
            } else {
                dots[i].classList.remove('active');
            }
        }
    }

    // 上一张
    function prevImage() {
        if (isAnimating) return;
        isAnimating = true;
        
        currentIndex--;
        updateBanner();
        
        // 检查是否需要跳转
        if (currentIndex === 0) {
            setTimeout(function() {
                bannerImg.style.transition = 'none';
                currentIndex = 4; // 跳转到真正的最后一张
                bannerImg.style.left = (-currentIndex * 1400) + 'px';
                
                setTimeout(function() {
                    bannerImg.style.transition = 'left 0.5s linear';
                    isAnimating = false;
                }, 50);
            }, 500);
        } else {
            setTimeout(function() {
                isAnimating = false;
            }, 500);
        }
    }

    // 下一张
    function nextImage() {
        if (isAnimating) return;
        isAnimating = true;
        
        currentIndex++;
        updateBanner();
        
        // 检查是否需要跳转
        if (currentIndex === 5) {
            setTimeout(function() {
                bannerImg.style.transition = 'none';
                currentIndex = 1; // 跳转到真正的第一张
                bannerImg.style.left = '-1400px';
                
                setTimeout(function() {
                    bannerImg.style.transition = 'left 0.5s linear';
                    isAnimating = false;
                }, 50);
            }, 500);
        } else {
            setTimeout(function() {
                isAnimating = false;
            }, 500);
        }
    }

    // 跳转到指定图片
    function goToImage(index) {
        if (isAnimating) return;
        isAnimating = true;
        
        currentIndex = index + 1;
        updateBanner();
        
        setTimeout(function() {
            isAnimating = false;
        }, 500);
    }

    // 自动轮播
    function startAutoPlay() {
        stopAutoPlay();
        timer = setInterval(nextImage, 4000);
    }

    function stopAutoPlay() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }

    // 绑定事件
    if (prevBtn) prevBtn.addEventListener('click', prevImage);
    if (nextBtn) nextBtn.addEventListener('click', nextImage);

    // 为每个指示点绑定点击事件
    for (let i = 0; i < dots.length; i++) {
        dots[i].addEventListener('click', function() {
            goToImage(i);
        });
    }

    // 鼠标悬停暂停
    var bannerContainer = document.querySelector('.banner-container');
    if (bannerContainer) {
        bannerContainer.addEventListener('mouseenter', stopAutoPlay);
        bannerContainer.addEventListener('mouseleave', startAutoPlay);
    }

    // 开始自动轮播
    startAutoPlay();
    updateDots(); // 更新初始指示点状态
}