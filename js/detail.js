// 详情页初始化
window.onload = function() {
    // 更新导航栏登录状态
    updateNavigation();
    
    // 初始化商品详情页交互功能
    initProductDetail();
};

// 更新导航栏登录状态
function updateNavigation() {
    // 获取导航栏中的登录/注册链接
    var loginLink = document.querySelector('.action .login');
    if (loginLink) {
        // 检查是否已登录
        var isLoggedIn = localStorage.getItem('sony_logged_in') === 'true';
        var username = localStorage.getItem('sony_username');
        
        if (isLoggedIn && username) {
            // 已登录：将链接文本改为"个人中心"，设置点击事件
            loginLink.textContent = '个人中心';
            loginLink.href = '#';
            setupPersonalCenter(loginLink);
        } else {
            // 未登录：显示"登录/注册"，跳转到登录页面
            loginLink.textContent = '登录/注册';
            loginLink.href = './login.html';
        }
    }
}

// 设置个人中心点击事件
function setupPersonalCenter(loginLink) {
    loginLink.onclick = function(e) {
        e.preventDefault(); // 阻止链接默认跳转
        
        // 从localStorage获取当前用户名
        var username = localStorage.getItem('sony_username');
        
        // 显示确认对话框，询问用户是否退出登录
        var confirmLogout = confirm(username + '，欢迎回来！\n\n是否要退出登录？');
        if (confirmLogout) {
            logoutUser(); // 用户确认后执行退出登录
        }
    };
}

// 退出登录功能
function logoutUser() {
    // 定义需要清除的所有登录相关localStorage键名
    var keysToRemove = [
        'sony_logged_in',     // 登录状态
        'sony_user',          // 用户完整信息
        'sony_username',      // 用户名
        'sony_remember_me',   // 记住我状态（已废弃）
        'sony_remembered_username' // 记住的用户名（已废弃）
    ];
    
    // 循环删除所有指定的localStorage数据
    keysToRemove.forEach(function(key) {
        localStorage.removeItem(key);
    });
    
    // 刷新页面以更新导航栏显示状态
    location.reload();
}

// 商品详情页交互功能
function initProductDetail() {
    // 缩略图点击切换主图功能
    var thumbnails = document.querySelectorAll('.thumbnail');
    var mainImage = document.getElementById('mainImage');

    for (var i = 0; i < thumbnails.length; i++) {
        thumbnails[i].onclick = function() {
            // 移除所有缩略图的active类（重置选中状态）
            for (var j = 0; j < thumbnails.length; j++) {
                thumbnails[j].className = thumbnails[j].className.replace(' active', '');
            }
            // 为当前点击的缩略图添加active类（高亮显示）
            this.className += ' active';
            // 获取当前缩略图对应的大图路径
            var newImageSrc = this.getAttribute('data-image');
            if (newImageSrc) {
                mainImage.src = newImageSrc; // 切换主图
            }
        };
    }

    // 选项卡切换功能
    var tabButtons = document.querySelectorAll('.tab-btn');
    var tabContents = document.querySelectorAll('.tab-content');

    for (var i = 0; i < tabButtons.length; i++) {
        tabButtons[i].onclick = function() {
            // 重置所有选项卡按钮的选中状态
            for (var j = 0; j < tabButtons.length; j++) {
                tabButtons[j].className = tabButtons[j].className.replace(' active', '');
            }
            // 设置当前按钮为选中状态
            this.className += ' active';
            
            // 隐藏所有选项卡内容
            for (var j = 0; j < tabContents.length; j++) {
                tabContents[j].className = tabContents[j].className.replace(' active', '');
            }
            
            // 根据data-tab属性显示对应的选项卡内容
            var tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).className += ' active';
        };
    }

    // 商品数量选择器功能
    var minusBtn = document.querySelector('.qty-btn.minus');
    var plusBtn = document.querySelector('.qty-btn.plus');
    var qtyInput = document.querySelector('.qty-input');

    if (minusBtn && plusBtn && qtyInput) {
        // 减少数量按钮点击事件
        minusBtn.onclick = function() {
            var currentValue = parseInt(qtyInput.value);
            if (currentValue > 1) { // 最小值为1
                qtyInput.value = currentValue - 1;
            }
        };

        // 增加数量按钮点击事件
        plusBtn.onclick = function() {
            var currentValue = parseInt(qtyInput.value);
            qtyInput.value = currentValue + 1; // 无上限增加
        };
    }

    // 商品选项选择功能（颜色、版本等）
    var optionButtons = document.querySelectorAll('.option-btn');

    for (var i = 0; i < optionButtons.length; i++) {
        optionButtons[i].onclick = function() {
            // 找到当前选项组的所有按钮
            var parent = this.parentElement;
            var siblings = parent.querySelectorAll('.option-btn');
            
            // 重置同组所有选项的选中状态
            for (var j = 0; j < siblings.length; j++) {
                siblings[j].className = siblings[j].className.replace(' active', '');
            }
            
            // 设置当前选项为选中状态
            this.className += ' active';
        };
    }

    // 添加到购物车功能
    var cartBtn = document.querySelector('.btn-cart');
    if (cartBtn) {
        cartBtn.onclick = function() {
            // 获取商品名称和数量
            var productName = document.querySelector('.product-title').textContent;
            var quantity = qtyInput ? qtyInput.value : 1;
            
            // 检查用户是否已登录
            var isLoggedIn = localStorage.getItem('sony_logged_in') === 'true';
            
            if (isLoggedIn) {
                // 已登录：显示添加成功提示
                alert('已添加 ' + quantity + ' 件 "' + productName + '" 到购物车');
                // TODO: 这里可以添加购物车数据存储逻辑
                // addToCart(productName, quantity);
            } else {
                // 未登录：提示用户先登录
                var confirmLogin = confirm('请先登录后再添加商品到购物车\n\n是否跳转到登录页面？');
                if (confirmLogin) {
                    window.location.href = './login.html'; // 跳转到登录页
                }
            }
        };
    }

    // 立即购买功能
    var buyBtn = document.querySelector('.btn-buy');
    if (buyBtn) {
        buyBtn.onclick = function() {
            // 获取商品名称和数量
            var productName = document.querySelector('.product-title').textContent;
            var quantity = qtyInput ? qtyInput.value : 1;
            
            // 检查用户是否已登录
            var isLoggedIn = localStorage.getItem('sony_logged_in') === 'true';
            
            if (isLoggedIn) {
                // 已登录：显示购买提示
                alert('即将购买 ' + quantity + ' 件 "' + productName + '"');
                // TODO: 这里可以添加购买逻辑
                // processOrder(productName, quantity);
            } else {
                // 未登录：提示用户先登录
                var confirmLogin = confirm('请先登录后再购买商品\n\n是否跳转到登录页面？');
                if (confirmLogin) {
                    window.location.href = './login.html'; // 跳转到登录页
                }
            }
        };
    }

    // 收藏夹功能
    var wishlistBtn = document.querySelector('.btn-wishlist');
    if (wishlistBtn) {
        var isWishlisted = false; // 记录当前收藏状态
        
        wishlistBtn.onclick = function() {
            // 检查用户是否已登录
            var isLoggedIn = localStorage.getItem('sony_logged_in') === 'true';
            
            if (!isLoggedIn) {
                // 未登录：提示用户先登录
                var confirmLogin = confirm('请先登录后再收藏商品\n\n是否跳转到登录页面？');
                if (confirmLogin) {
                    window.location.href = './login.html'; // 跳转到登录页
                }
                return; // 未登录不执行后续操作
            }
            
            if (!isWishlisted) {
                // 收藏商品：改变按钮样式和状态
                this.innerHTML = '❤'; // 改为实心爱心
                this.style.color = '#d70000'; // 改为红色
                alert('已添加到收藏夹');
                isWishlisted = true; // 更新收藏状态
                // TODO: 这里可以添加收藏夹数据存储逻辑
                // addToWishlist(productId);
            } else {
                // 取消收藏：恢复按钮样式和状态
                this.innerHTML = '❤'; // 保持爱心图标
                this.style.color = '#333'; // 恢复默认颜色
                alert('已从收藏夹移除');
                isWishlisted = false; // 更新收藏状态
                // TODO: 这里可以添加移除收藏夹逻辑
                // removeFromWishlist(productId);
            }
        };
    }
    
    // 初始化搜索功能
    setupSearch();
}

// 搜索功能
function setupSearch() {
    // 获取搜索表单元素
    var searchForm = document.querySelector('.action form');
    if (!searchForm) return; // 如果没有搜索表单，直接返回
    
    var searchInput = searchForm.querySelector('input[type="text"]');
    var searchButton = searchForm.querySelector('.icon-search');
    
    // 执行搜索的主要函数
    function performSearch(searchTerm) {
        // 检查搜索关键词是否为空
        if (!searchTerm.trim()) {
            alert('请输入搜索关键词');
            return;
        }
        
        // 模拟商品数据（实际项目中应从服务器获取）
        var products = [
            { name: 'Alpha 7R V', description: '全画幅微单™双影像画质旗舰', price: 'RMB 23,999.00', category: '热力推荐' },
            { name: 'Alpha 7 IV', description: '索尼全画幅微单™新基准', price: 'RMB 15,999.00', category: '热力推荐' },
            { name: 'ZV-E1', description: '全画幅Vlog旗舰相机 白色', price: 'RMB 14,999.00', category: '热力推荐' },
            { name: 'FE 24-70mm F2.8 GM II', description: '新一代全画幅标准变焦G大师镜头', price: 'RMB 13,999.00', category: '热力推荐' },
            { name: 'FE 50mm F1.2 GM', description: '全画幅大光圈定焦G大师镜头', price: 'RMB 14,799.00', category: '热力推荐' },
            { name: 'FE PZ 16-35mm F4 G', description: '全画幅广角电动变焦F4恒定光圈G镜头', price: 'RMB 7,799.00', category: '热力推荐' },
        ];
        
        // 过滤商品：在名称、描述、分类中搜索关键词
        searchTerm = searchTerm.toLowerCase();
        var results = products.filter(function(product) {
            return product.name.toLowerCase().includes(searchTerm) || 
                   product.description.toLowerCase().includes(searchTerm) ||
                   product.category.toLowerCase().includes(searchTerm);
        });
        
        // 显示搜索结果
        if (results.length > 0) {
            // 构建搜索结果消息
            var resultMessage = '搜索 "' + searchTerm + '" 找到 ' + results.length + ' 个结果：\n\n';
            results.forEach(function(product, index) {
                resultMessage += (index + 1) + '. ' + product.name + '\n';
                resultMessage += '   描述：' + product.description + '\n';
                if (product.price) {
                    resultMessage += '   价格：' + product.price + '\n';
                }
                resultMessage += '   分类：' + product.category + '\n\n';
            });
            alert(resultMessage); // 弹窗显示搜索结果
        } else {
            // 没有找到结果
            alert('抱歉，没有找到与 "' + searchTerm + '" 相关的产品。\n\n请尝试其他关键词。');
        }
    }
    
    // 表单提交事件（按提交按钮）
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault(); // 阻止表单默认提交
        var searchTerm = searchInput.value.trim();
        performSearch(searchTerm);
    });
    
    // 搜索图标点击事件
    if (searchButton) {
        searchButton.addEventListener('click', function(e) {
            e.preventDefault(); // 阻止默认行为
            var searchTerm = searchInput.value.trim();
            performSearch(searchTerm);
        });
    }
    
    // 回车键搜索功能
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault(); // 阻止默认行为
            var searchTerm = searchInput.value.trim();
            performSearch(searchTerm);
        }
    });
}