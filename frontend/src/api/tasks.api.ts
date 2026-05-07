import { axiosInstance } from "./axios";

export const getTasks = async (
    status?: string
) => {
    const response = await axiosInstance.get(
        "/tasks",
        {
            params: {
                status,
            },
        }
    );

    return response.data;
};

export const createTask = async (
    data: {
        title: string;
        description: string;
        status: string;
    }
) => {
    const response =
        await axiosInstance.post(
            "/tasks",
            data
        );

    return response.data;
};

export const updateTask = async ({
    id,
    data,
}: {
    id: number;
    data: {
        title?: string;
        description?: string;
        status?: string;
    };
}) => {
    const response = await axiosInstance.put(
        `/tasks/${id}`,
        data
    );

    return response.data;
};

export const deleteTask = async (
    id: number
) => {
    const response = await axiosInstance.delete(
        `/tasks/${id}`
    );

    return response.data;
};