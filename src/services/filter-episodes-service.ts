import { repositoryPodcast } from "../repositories/podcasts-repository"
import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { StatusCode } from "../utils/status-code";

export const serviceFilterEpisodes = async (url: string | undefined): Promise<PodcastTransferModel> => {
    const podcastName = url?.split("?p=")[1] || "";
    const data = await repositoryPodcast(podcastName);

    const responseFormat: PodcastTransferModel = {
        statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT,
        body: data
    };

    return responseFormat;
}