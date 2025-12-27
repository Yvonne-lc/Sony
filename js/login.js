// 页面加载完成后执行
window.onload = function() {
    // 检查登录状态
    checkLoginStatus();
    
    // 设置密码显示/隐藏按钮
    setupPasswordToggle();
    
    // 设置表单切换
    setupFormSwitching();
    
    // 设置表单验证
    setupFormValidation();
};

// 检查登录状态
function checkLoginStatus() {
    // 从localStorage获取登录状态
    var isLoggedIn = localStorage.getItem('sony_logged_in') === 'true';
    
    if (isLoggedIn) {
        // 如果已经登录，直接跳转到首页
        window.location.href = './index.html';
        return;
    }
}

// 设置密码显示/隐藏功能
function setupPasswordToggle() {
    // 登录密码显示/隐藏
    var toggleLoginBtn = document.getElementById('toggle-login-password');
    var loginPassword = document.getElementById('login-password');
    
    if (toggleLoginBtn && loginPassword) {
        // 绑定点击事件：切换密码显示状态
        toggleLoginBtn.onclick = function() {
            if (loginPassword.type === 'password') {
                // 显示密码
                loginPassword.type = 'text';
                toggleLoginBtn.innerHTML = '<span class="iconfont icon-show"></span>';
            } else {
                // 隐藏密码
                loginPassword.type = 'password';
                toggleLoginBtn.innerHTML = '<span class="iconfont icon-hide"></span>';
            }
        };
        // 初始化图标为"隐藏"状态
        toggleLoginBtn.innerHTML = '<span class="iconfont icon-hide"></span>';
    }
    
    // 注册密码显示/隐藏
    var toggleRegisterBtn = document.getElementById('toggle-register-password');
    var registerPassword = document.getElementById('register-password');
    
    if (toggleRegisterBtn && registerPassword) {
        toggleRegisterBtn.onclick = function() {
            if (registerPassword.type === 'password') {
                registerPassword.type = 'text';
                toggleRegisterBtn.innerHTML = '<span class="iconfont icon-show"></span>';
            } else {
                registerPassword.type = 'password';
                toggleRegisterBtn.innerHTML = '<span class="iconfont icon-hide"></span>';
            }
        };
        toggleRegisterBtn.innerHTML = '<span class="iconfont icon-hide"></span>';
    }
    
    // 确认密码显示/隐藏
    var toggleConfirmBtn = document.getElementById('toggle-confirm-password');
    var confirmPassword = document.getElementById('register-confirm-password');
    
    if (toggleConfirmBtn && confirmPassword) {
        toggleConfirmBtn.onclick = function() {
            if (confirmPassword.type === 'password') {
                confirmPassword.type = 'text';
                toggleConfirmBtn.innerHTML = '<span class="iconfont icon-show"></span>';
            } else {
                confirmPassword.type = 'password';
                toggleConfirmBtn.innerHTML = '<span class="iconfont icon-hide"></span>';
            }
        };
        toggleConfirmBtn.innerHTML = '<span class="iconfont icon-hide"></span>';
    }
}

// 设置表单切换功能
function setupFormSwitching() {
    // 获取所有表单和选项卡DOM元素
    var loginTab = document.getElementById('login-tab');
    var registerTab = document.getElementById('register-tab');
    var loginForm = document.getElementById('login-form');
    var registerForm = document.getElementById('register-form');
    var goToRegister = document.getElementById('go-to-register');
    var goToLogin = document.getElementById('go-to-login');
    
    // 重置所有选项卡和表单为未激活状态
    function resetAll() {
        // 重置选项卡
        if (loginTab) loginTab.className = 'auth-tab';
        if (registerTab) registerTab.className = 'auth-tab';
        
        // 重置表单
        if (loginForm) loginForm.className = 'auth-form';
        if (registerForm) registerForm.className = 'auth-form';
    }
    
    // 显示登录表单
    function showLogin() {
        resetAll();
        if (loginTab) loginTab.className = 'auth-tab active';
        if (loginForm) loginForm.className = 'auth-form active';
        clearAllErrors(); // 清除错误信息
    }
    
    // 显示注册表单
    function showRegister() {
        resetAll();
        if (registerTab) registerTab.className = 'auth-tab active';
        if (registerForm) registerForm.className = 'auth-form active';
        clearAllErrors(); // 清除错误信息
    }
    
    // 绑定点击事件
    if (loginTab) loginTab.onclick = showLogin;
    if (registerTab) registerTab.onclick = showRegister;
    
    // 点击"立即注册"链接切换到注册表单
    if (goToRegister) {
        goToRegister.onclick = function(e) {
            e.preventDefault(); // 阻止链接默认跳转行为
            showRegister();
        };
    }
    
    // 点击"立即登录"链接切换到登录表单
    if (goToLogin) {
        goToLogin.onclick = function(e) {
            e.preventDefault(); // 阻止链接默认跳转行为
            showLogin();
        };
    }
    
    // 初始化显示登录表单
    showLogin();
}

// 清除所有错误信息
function clearAllErrors() {
    // 移除所有错误消息元素
    var errors = document.querySelectorAll('.error-message');
    for (var i = 0; i < errors.length; i++) {
        errors[i].remove();
    }
    
    // 移除输入框的错误样式
    var inputs = document.querySelectorAll('.form-control');
    for (var i = 0; i < inputs.length; i++) {
        inputs[i].className = inputs[i].className.replace(' error', '');
    }
}

// 显示错误信息
function showError(inputElement, message) {
    // 先移除该输入框的所有错误信息
    removeError(inputElement);
    
    // 只有有错误信息时才创建
    if (message && message.trim() !== '') {
        // 创建错误信息元素
        var errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        
        // 在.form-group中插入错误信息
        var formGroup = inputElement.closest('.form-group');
        if (formGroup) {
            formGroup.appendChild(errorElement);
        } else {
            inputElement.parentElement.appendChild(errorElement);
        }
    }
    
    // 高亮显示错误输入框
    inputElement.className += ' error';
}

// 移除错误信息
function removeError(inputElement) {
    // 从.form-group中查找所有错误信息
    var formGroup = inputElement.closest('.form-group');
    var errorElements = [];
    
    if (formGroup) {
        errorElements = formGroup.querySelectorAll('.error-message');
    } else {
        errorElements = inputElement.parentElement.querySelectorAll('.error-message');
    }
    
    // 移除所有错误信息
    for (var i = 0; i < errorElements.length; i++) {
        errorElements[i].remove();
    }
    
    // 移除输入框的错误样式
    inputElement.className = inputElement.className.replace(' error', '');
}

// 设置表单验证
function setupFormValidation() {
    // 登录表单验证
    var loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.onsubmit = function(event) {
            event.preventDefault(); // 阻止表单默认提交
            
            var isValid = true; // 验证是否通过
            
            // 验证账号
            var loginUser = document.getElementById('login-user');
            if (!loginUser || loginUser.value.trim() === '') {
                showError(loginUser, '请输入账号');
                isValid = false;
            } else {
                removeError(loginUser);
            }
            
            // 验证密码
            var loginPassword = document.getElementById('login-password');
            if (!loginPassword || loginPassword.value === '') {
                showError(loginPassword, '请输入密码');
                isValid = false;
            } else {
                removeError(loginPassword);
            }
            
            if (isValid) {
                // 获取表单数据
                var username = loginUser.value.trim();
                var password = loginPassword.value;
                
                // 检查用户是否存在
                var users = JSON.parse(localStorage.getItem('sony_users') || '[]');
                var userFound = null;
                
                // 遍历用户列表，检查用户名或邮箱是否存在
                for (var i = 0; i < users.length; i++) {
                    if (users[i].name === username || users[i].email === username) {
                        userFound = users[i];
                        break;
                    }
                }
                
                if (userFound) {
                    // 验证密码
                    if (userFound.password === password) {
                        // 弹框提示成功
                        alert('登录成功！点击确定跳转到首页');
                        
                        // 存储登录状态到localStorage
                        var userData = {
                            username: username,
                            name: userFound.name,
                            email: userFound.email,
                            timestamp: new Date().getTime()
                        };
                        localStorage.setItem('sony_user', JSON.stringify(userData));
                        localStorage.setItem('sony_logged_in', 'true');
                        localStorage.setItem('sony_username', username);
                        
                        // 跳转到首页
                        window.location.href = './index.html';
                    } else {
                        showError(loginPassword, '密码错误');
                    }
                } else {
                    showError(loginUser, '用户不存在，请先注册');
                }
            }
            
            return false;
        };
    }
    
    // 注册表单验证
    var registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.onsubmit = function(event) {
            event.preventDefault(); // 阻止表单默认提交
            
            var isValid = true; // 验证是否通过
            
            // 验证昵称：非空且至少2个字符
            var registerName = document.getElementById('register-name');
            if (registerName.value.trim() === '') {
                showError(registerName, '请输入昵称');
                isValid = false;
            } else if (registerName.value.trim().length < 2) {
                showError(registerName, '昵称至少2个字符');
                isValid = false;
            } else {
                removeError(registerName);
            }
            
            // 验证邮箱：非空且格式正确（使用正则表达式验证）
            var registerEmail = document.getElementById('register-email');
            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (registerEmail.value.trim() === '') {
                showError(registerEmail, '请输入邮箱');
                isValid = false;
            } else if (!emailPattern.test(registerEmail.value.trim())) {
                showError(registerEmail, '请输入有效的邮箱地址');
                isValid = false;
            } else {
                removeError(registerEmail);
            }
            
            // 验证密码：非空且至少8个字符
            var registerPassword = document.getElementById('register-password');
            if (registerPassword.value === '') {
                showError(registerPassword, '请输入密码');
                isValid = false;
            } else if (registerPassword.value.length < 8) {
                showError(registerPassword, '密码至少需要8个字符');
                isValid = false;
            } else {
                removeError(registerPassword);
            }
            
            // 验证确认密码：非空且与密码一致
            var confirmPassword = document.getElementById('register-confirm-password');
            if (confirmPassword.value === '') {
                showError(confirmPassword, '请再次输入密码');
                isValid = false;
            } else if (confirmPassword.value !== registerPassword.value) {
                showError(confirmPassword, '两次输入的密码不一致');
                isValid = false;
            } else {
                removeError(confirmPassword);
            }
            
            if (isValid) {
                // 检查用户是否已存在（邮箱和昵称唯一性验证）
                var users = JSON.parse(localStorage.getItem('sony_users') || '[]');
                var emailExists = false;
                var nameExists = false;
                
                for (var i = 0; i < users.length; i++) {
                    if (users[i].email === registerEmail.value.trim()) {
                        emailExists = true;
                    }
                    if (users[i].name === registerName.value.trim()) {
                        nameExists = true;
                    }
                }
                
                // 邮箱已存在，显示错误
                if (emailExists) {
                    showError(registerEmail, '该邮箱已被注册');
                    return false;
                }
                
                // 昵称已存在，显示错误
                if (nameExists) {
                    showError(registerName, '该昵称已被使用');
                    return false;
                }
                
                // 创建用户数据对象
                var userData = {
                    name: registerName.value.trim(),
                    email: registerEmail.value.trim(),
                    password: registerPassword.value, // 实际项目应该加密存储
                    registeredAt: new Date().getTime() // 注册时间戳
                };
                
                // 保存用户数据到localStorage
                users.push(userData);
                localStorage.setItem('sony_users', JSON.stringify(users));
                
                // 弹框提示成功
                alert('注册成功！点击确定跳转到登录页面');
                
                // 切换到登录表单
                var loginTab = document.getElementById('login-tab');
                if (loginTab) {
                    loginTab.click();
                }
                
                // 填充用户名（使用注册的邮箱）
                var loginUserInput = document.getElementById('login-user');
                if (loginUserInput) {
                    loginUserInput.value = registerEmail.value.trim();
                }
                
                // 清除注册表单
                registerForm.reset();
            }
            
            return false;
        };
    }
}