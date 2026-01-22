export const BASE_API_URLS = {
    validateAccount: 'http://127.0.0.1:9091',
    addAccount: 'http://127.0.0.1:9093',
    migrationReport: 'http://127.0.0.1:9094',
    overwriteAccount: 'http://127.0.0.1:9092'
};

export const API_ENDPOINTS = {
    validate: '/validate_account',
    add: '/generate_insert_queries',
    overwrite: '/overwrite',
    migrationReport: '/api/account-details'
};

export const UI_ELEMENTS = {
    containers: {
        form: 'form-layout',
        success: 'success-page',
        loading: 'loading-overlay',
        error: 'error-message',
        successMessage: 'success-message',
        detailReport: 'detailreport-container',
        login: 'login-container'
    },
    tables: {
        success: 'success-table',
        report: 'report-table'
    }
};

export const STATUS_COLORS = {
    Success: '#148336',
    Warning: '#F3982B',
    Error: 'red'
};