const GTC_API_URL = "https://api.gt-companion.com";

export const getCompanyInfo = async (token) => {
    const response = await fetch(`${GTC_API_URL}/company`, {
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    });

    if (!response.ok && response.status !== 200) {
        return null;
    }

    return await response.json();
};