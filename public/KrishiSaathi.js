// State and City data for soil condition (Global)
const statesAndCities = {
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Kolhapur', 'Satara', 'Sangli', 'Latur'],
    'Karnataka': ['Bangalore', 'Mysore', 'Hubli', 'Mangalore', 'Belgaum', 'Gulbarga', 'Davanagere', 'Bellary', 'Bijapur', 'Shimoga'],
    'Punjab': ['Chandigarh', 'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali', 'Firozpur', 'Hoshiarpur', 'Moga'],
    'Haryana': ['Gurgaon', 'Faridabad', 'Panipat', 'Ambala', 'Yamunanagar', 'Rohtak', 'Hisar', 'Karnal', 'Sonipat', 'Panchkula'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Ghaziabad', 'Agra', 'Varanasi', 'Meerut', 'Allahabad', 'Bareilly', 'Aligarh', 'Moradabad'],
    'Rajasthan': ['Jaipur', 'Jodhpur', 'Kota', 'Bikaner', 'Udaipur', 'Ajmer', 'Bhilwara', 'Alwar', 'Bharatpur', 'Sikar'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Gandhinagar', 'Junagadh', 'Anand', 'Navsari'],
    'Madhya Pradesh': ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain', 'Sagar', 'Dewas', 'Satna', 'Ratlam', 'Rewa'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Tiruppur', 'Erode', 'Vellore', 'Thoothukudi'],
    'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri', 'Malda', 'Burdwan', 'Kharagpur', 'Haldia', 'Raiganj']
};

// Soil condition data (Global)
const soilConditions = {
    'Mumbai': { N: 'Good', P: 'Low', K: 'Good', recommendation: 'Add DAP for Phosphorus boost' },
    'Pune': { N: 'Excellent', P: 'Good', K: 'Low', recommendation: 'Add Potash fertilizer' },
    'Bangalore': { N: 'Good', P: 'Good', K: 'Good', recommendation: 'Maintain current nutrient levels' },
    'Chandigarh': { N: 'Excellent', P: 'Excellent', K: 'Good', recommendation: 'Soil is well balanced' },
    'Lucknow': { N: 'Low', P: 'Good', K: 'Good', recommendation: 'Add Urea for Nitrogen' },
    'Jaipur': { N: 'Good', P: 'Low', K: 'Low', recommendation: 'Add NPK complex fertilizer' },
    'Ahmedabad': { N: 'Good', P: 'Good', K: 'Low', recommendation: 'Add Muriate of Potash' },
    'Bhopal': { N: 'Good', P: 'Low', K: 'Good', recommendation: 'Add Phosphorus rich fertilizer' },
    'Chennai': { N: 'Low', P: 'Good', K: 'Good', recommendation: 'Add Nitrogen fertilizer' },
    'Kolkata': { N: 'Good', P: 'Good', K: 'Excellent', recommendation: 'Well balanced soil' }
};

// Global function to handle state change
function handleStateChange(selectedState) {
    console.log('handleStateChange called with:', selectedState);
    const citySelect = document.getElementById('soilCitySelect');
    const checkSoilBtn = document.getElementById('checkSoilBtn');
    
    if (!citySelect || !checkSoilBtn) {
        console.log('City select or button not found');
        return;
    }

    citySelect.innerHTML = '<option value="">Select City</option>';
    citySelect.disabled = !selectedState;
    checkSoilBtn.disabled = true;

    if (selectedState && statesAndCities[selectedState]) {
        console.log('Adding cities for state:', selectedState);
        console.log('Cities:', statesAndCities[selectedState]);
        
        statesAndCities[selectedState].forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            citySelect.appendChild(option);
            console.log('Added city:', city);
        });
        citySelect.disabled = false;
    }
}

// Global function to handle city change
function handleCityChange(selectedCity) {
    console.log('handleCityChange called with:', selectedCity);
    const checkSoilBtn = document.getElementById('checkSoilBtn');
    
    if (checkSoilBtn) {
        checkSoilBtn.disabled = !selectedCity;
    }
}

// Global function to handle check soil button click
function handleCheckSoil() {
    const stateSelect = document.getElementById('soilStateSelect');
    const citySelect = document.getElementById('soilCitySelect');
    
    if (stateSelect && citySelect) {
        const selectedState = stateSelect.value;
        const selectedCity = citySelect.value;
        
        console.log('Check soil clicked - State:', selectedState, 'City:', selectedCity);
        
        if (selectedState && selectedCity) {
            updateSoilCondition(selectedCity, selectedState);
        }
    }
}

// Manual test function
function testSoilDropdowns() {
    console.log('Manual test function called - dropdowns should be working now!');
    console.log('States available:', Object.keys(statesAndCities));
    
    // Test if elements exist
    const stateSelect = document.getElementById('soilStateSelect');
    const citySelect = document.getElementById('soilCitySelect');
    console.log('State select found:', !!stateSelect);
    console.log('City select found:', !!citySelect);
}

        // App state
        const appState = {
            userProfile: {},
            currentView: 'dashboard', // default content view
            regionalNames: {
                'hi': 'किसान साथी',
                'pa': 'ਕਿਸਾਨ ਸਾਥੀ',
                'mr': 'शेतकरी साथी',
                'en': ''
            }
        };

        // Get all DOM elements
        const profileView = document.getElementById('profileView');
        const mainAppView = document.getElementById('mainAppView');
        const profileForm = document.getElementById('profileForm');
        const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
        const mainContentDivs = document.querySelectorAll('.main-content');
        
        // AI Help Modal Elements
        const aiHelpButton = document.getElementById('aiHelpButton');
        const aiHelpModal = document.getElementById('aiHelpModal');
        const closeAiModal = document.getElementById('closeAiModal');

        // Function to switch main content
        function showMainContent(contentId) {
            // Hide all content
            mainContentDivs.forEach(div => {
                div.classList.add('hidden');
            });
            // Show selected content
            const activeContent = document.getElementById(`content_${contentId}`);
            if (activeContent) {
                activeContent.classList.remove('hidden');
            }
            // Update nav active state
            bottomNavItems.forEach(item => {
                item.classList.remove('active');
                if (item.dataset.content === contentId) {
                    item.classList.add('active');
                }
            });
            appState.currentView = contentId;
            
            // Initialize soil dropdowns when dashboard is shown
            if (contentId === 'dashboard') {
                setTimeout(initializeSoilDropdowns, 100);
            }
            
            // Scroll to top
            window.scrollTo(0, 0);
        }

        // Function to update header
        function updateHeader() {
            const { name, language } = appState.userProfile;
            const regionalNameEl = document.getElementById('regionalAppName');
            
            regionalNameEl.textContent = appState.regionalNames[language] || '';
        }

        // Function to personalize content
        function personalizeContent() {
            const { name, location, cropType, landSize } = appState.userProfile;
            
            // Dashboard
            document.getElementById('profileName').textContent = name || 'User';
            document.getElementById('weatherLocation').textContent = location || 'Your Location';
            document.getElementById('soilCrop').textContent = cropType || 'your crop';
            document.getElementById('marketCrop').textContent = cropType || 'Your Crop';

            // Techniques
            document.getElementById('techCrop').textContent = cropType || 'your crop';
            document.getElementById('techCrop2').textContent = cropType || 'your crop';
            
            // Schemes
            document.getElementById('schemeLandSize').textContent = landSize || 'your land';
            document.getElementById('schemeCrop').textContent = cropType || 'your crop';
            
            // Market
            document.getElementById('marketCrop2').textContent = cropType || 'crop';
            document.getElementById('marketLocation').textContent = location || 'Your Town';
        }

        // Event Listener for Profile Form Submission
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(profileForm);
            appState.userProfile = Object.fromEntries(formData.entries());
            
            // Hide profile, show main app
            profileView.classList.add('hidden');
            mainAppView.classList.remove('hidden');
            
            // Update UI with profile data
            updateHeader();
            personalizeContent();
            
            // Show default view
            showMainContent(appState.currentView);

            // Initialize soil dropdowns
            initializeSoilDropdowns();

            // Re-initialize icons for the main app
            lucide.createIcons();
        });

        // Event Listeners for Bottom Nav
        bottomNavItems.forEach(item => {
            item.addEventListener('click', () => {
                showMainContent(item.dataset.content);
            });
        });

        // Event Listeners for AI Help Modal
        aiHelpButton.addEventListener('click', () => {
            aiHelpModal.classList.remove('hidden');
        });
        closeAiModal.addEventListener('click', () => {
            aiHelpModal.classList.add('hidden');
        });
        // Close modal if clicking on the background
        aiHelpModal.addEventListener('click', (e) => {
            if (e.target === aiHelpModal) {
                aiHelpModal.classList.add('hidden');
            }
        });

        // Data already defined at the top of the file

        // Initialize soil condition dropdowns
        function initializeSoilDropdowns() {
            console.log('Initializing soil dropdowns...');
            const stateSelect = document.getElementById('soilStateSelect');
            const citySelect = document.getElementById('soilCitySelect');
            const checkSoilBtn = document.getElementById('checkSoilBtn');

            console.log('Elements found:', { stateSelect, citySelect, checkSoilBtn });

            // Check if elements exist
            if (!stateSelect || !citySelect || !checkSoilBtn) {
                console.log('Soil dropdown elements not found, retrying...');
                setTimeout(initializeSoilDropdowns, 100);
                return;
            }

            // Check if already initialized to prevent duplicate event listeners
            if (stateSelect.dataset.initialized === 'true') {
                console.log('Dropdowns already initialized, skipping...');
                return;
            }

            // Don't repopulate states since they're already in HTML
            console.log('States already populated in HTML, skipping state population');

            // State change handler
            stateSelect.addEventListener('change', function() {
                const selectedState = this.value;
                console.log('State selected:', selectedState);
                
                citySelect.innerHTML = '<option value="">Select City</option>';
                citySelect.disabled = !selectedState;
                checkSoilBtn.disabled = true;

                if (selectedState && statesAndCities[selectedState]) {
                    console.log('Cities for', selectedState, ':', statesAndCities[selectedState]);
                    statesAndCities[selectedState].forEach(city => {
                        const option = document.createElement('option');
                        option.value = city;
                        option.textContent = city;
                        citySelect.appendChild(option);
                        console.log('Added city:', city);
                    });
                    citySelect.disabled = false;
                }
            });

            // City change handler
            citySelect.addEventListener('change', function() {
                const selectedCity = this.value;
                checkSoilBtn.disabled = !selectedCity;
            });

            // Check soil button handler
            checkSoilBtn.addEventListener('click', function() {
                const selectedState = stateSelect.value;
                const selectedCity = citySelect.value;
                
                if (selectedState && selectedCity) {
                    updateSoilCondition(selectedCity, selectedState);
                }
            });

            // Mark as initialized
            stateSelect.dataset.initialized = 'true';
            console.log('Soil dropdowns initialization complete');
        }

        // Update soil condition display
        function updateSoilCondition(city, state) {
            const soilLocationElement = document.getElementById('soilLocation');
            const soilData = soilConditions[city] || {
                N: 'Good', P: 'Medium', K: 'Good', 
                recommendation: 'General fertilizer recommendations apply'
            };

            // Update location display
            soilLocationElement.textContent = `${city}, ${state}`;

            // Update NPK values
            const nElement = document.querySelector('.bg-gray-100:has(span.text-green-600)');
            const pElement = document.querySelector('.bg-gray-100:has(span.text-yellow-600)');
            const kElement = document.querySelectorAll('.bg-gray-100')[2];

            // Update N value
            updateNutrientDisplay(document.querySelectorAll('.bg-gray-100')[0], 'N', soilData.N);
            
            // Update P value
            updateNutrientDisplay(document.querySelectorAll('.bg-gray-100')[1], 'P', soilData.P);
            
            // Update K value
            updateNutrientDisplay(document.querySelectorAll('.bg-gray-100')[2], 'K', soilData.K);

            // Update recommendation
            const recommendElement = document.querySelector('[data-i18n="recommend"]');
            recommendElement.innerHTML = `<span data-i18n="recommend">Recommend:</span> ${soilData.recommendation}`;

            // Show success message
            showNotification(`Soil condition updated for ${city}, ${state}`, 'success');
        }

        // Helper function to update nutrient display
        function updateNutrientDisplay(element, nutrient, value) {
            let colorClass;
            switch(value.toLowerCase()) {
                case 'excellent':
                    colorClass = 'text-green-700';
                    break;
                case 'good':
                    colorClass = 'text-green-600';
                    break;
                case 'medium':
                    colorClass = 'text-yellow-600';
                    break;
                case 'low':
                    colorClass = 'text-red-600';
                    break;
                default:
                    colorClass = 'text-gray-600';
            }
            
            element.innerHTML = `${nutrient}: <span class="font-bold ${colorClass}">${value}</span>`;
        }

        // Show notification function
        function showNotification(message, type = 'info') {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = `fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg ${
                type === 'success' ? 'bg-green-500 text-white' : 
                type === 'error' ? 'bg-red-500 text-white' : 
                'bg-blue-500 text-white'
            }`;
            notification.textContent = message;
            
            document.body.appendChild(notification);
            
            // Remove notification after 3 seconds
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }

        // Functions are now defined globally at the top of the file

        // Initial icon render (for profile page)
        lucide.createIcons();

        // Check if profile is already "saved" (for dev/testing)
        // In a real app, you'd use localStorage
        // init(); // In this flow, we always start with profile
