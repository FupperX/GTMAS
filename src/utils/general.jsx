const GTC_API_URL = "https://api.gt-companion.com";

export const fetchWithToken = async (path, token) => {
    const response = await fetch(`${GTC_API_URL}/${path}`, {
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    });

    if (!response.ok && response.status !== 200) {
        return null;
    }

    return await response.json();
};

export const getCompanyInfo = async (token) => {
    return await fetchWithToken("company", token);
};

export const getGuildProduction = async (token) => {
    return await fetchWithToken("intel/context/guild/production?guild_id=63", token);
};