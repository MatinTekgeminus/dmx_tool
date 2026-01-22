import { BASE_API_URLS } from '../config.js';

export async function handleOverwriteAction(data) {
    try {
        console.log('Executing overwrite action with data:', data); // Debug log

        const overwriteData = {
            account_ids: data.account_ids,
            user_id: data.user_id,
            source_connection_name: data.source_connection_name,
            target_connection_name: data.target_connection_name,
            encrypt_personal_data: data.encrypt_personal_data
        };

        document.getElementById('loading-overlay').style.display = 'flex';
        document.getElementById('success-page').style.display = 'none';

        const response = await fetch(`${BASE_API_URLS.overwriteAccount}/overwrite`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(overwriteData),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response;
    } catch (error) {
        console.error('Error in handleOverwriteAction:', error);
        throw error;
    }
}