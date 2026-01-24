/**
 * Utility functions for handling API errors.
 */

/**
 * Parses an error object and returns a user-friendly message.
 * @param {Error} error - The error object from axios or other sources.
 * @returns {string} - A user-friendly error message.
 */
export const getErrorMessage = (error) => {
    if (!error) return 'An unknown error occurred.';

    if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        const { data, status } = error.response;

        if (data && data.message) {
            return data.message;
        }

        // Use standard HTTP status messages if no specific message is provided
        switch (status) {
            case 400: return 'Bad Request. Please check your input.';
            case 401: return 'Unauthorized. Please login again.';
            case 403: return 'Forbidden. You do not have permission to access this resource.';
            case 404: return 'Resource not found.';
            case 500: return 'Internal Server Error. Please try again later.';
            case 502: return 'Bad Gateway. The server is down.';
            case 503: return 'Service Unavailable. Please try again later.';
            default: return `Error: ${status} - ${error.message}`;
        }
    } else if (error.request) {
        // The request was made but no response was received
        return 'Network error. Please check your internet connection.';
    } else {
        // Something happened in setting up the request that triggered an Error
        return error.message || 'An unexpected error occurred.';
    }
};

/**
 * Logs errors to the console in development mode.
 * @param {Error} error - The error to log.
 * @param {string} context - Optional context about where the error occurred.
 */
export const logError = (error, context = '') => {
    if (process.env.NODE_ENV === 'development') {
        const message = context ? `[${context}] Error:` : 'Error:';
        console.error(message, error);
    }
};
