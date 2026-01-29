async function apiRequest(endpoint, method = 'GET', body = null) {
    const headers = {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
    };
    const options = { method, headers };
    if (body) options.body = JSON.stringify(body);

    // Ensure endpoint ends with / to match Django URL patterns
    const endpointUrl = endpoint.endsWith('/') ? endpoint : endpoint + '/';
    const url = `${API_BASE}${endpointUrl}`;
    
    console.log(`[API] ${method} ${url}`);
    
    const res = await fetch(url, options);
    
    if (res.status === 401) {
        logout();
        throw new Error('Unauthorized - redirecting to login');
    }
    
    if (res.status === 204) return null;
    
    // Check if response is JSON
    const contentType = res.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
        const text = await res.text();
        console.error(`[API] Expected JSON but got: ${contentType}`, text);
        throw new Error(`Server error: ${res.status} - ${res.statusText}`);
    }
    
    const data = await res.json();
    
    if (!res.ok) {
        console.error(`[API] Error response:`, data);
        throw new Error(JSON.stringify(data));
    }
    
    return data;
}

async function buatBooking(jadwalId, pemusikId) {
    try {
        await apiRequest('booking', 'POST', { 
            jadwal: parseInt(jadwalId), 
            pemusik: parseInt(pemusikId) 
        });
        alert("Booking Berhasil! Silakan cek di Dashboard.");
        window.location.href = 'dashboard.html';
    } catch (err) {
        alert("Gagal melakukan booking!");
    }
}
