export type Network = {
    name: string;
    id: string;
    description: string;
    apiBaseUrl: string;
    logo: string;
};

export const networks: Network[] = [
    {
        name: "STAN / Sub",
        id: "stan",
        description: "Réseau de transport de l'agglomération de Nancy",
        apiBaseUrl: "https://api.navitia.io/v1/coverage/stan",
        logo: "/networks/stan.svg",
    }
];