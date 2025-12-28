"use client";

import {useCallback} from "react";
import Button from "@/components/atoms/Button";
// import {useTasks} from "@/hooks/features/useWorkflow";
// import {useAppContext} from "@/context/AppContext";
import {usePostDetail} from "@/hooks/features/useContent";

const TestPage = () => {
    // const { state: {activeContext, user}} = useAppContext()
    const posts = usePostDetail("34eee765-0a73-4f8e-b4c2-967cbccc4a6a");

    const callback = useCallback(async () => {
        // 34eee765-0a73-4f8e-b4c2-967cbccc4a6a post
        // 1cec2670-067a-44ff-86a3-2f1c84c93951 project
        // await tasks.actions.createTask({
        //     tags: ["first", "second"],
        //     title: {fa: "new task"},
        //     projectId: "1cec2670-067a-44ff-86a3-2f1c84c93951",
        //     assigneeId: user.id,
        // });
        await posts.mutate()
    }, [posts])

    return (<>
        <p>{JSON.stringify(posts.isLoading)}</p>
        <p>{JSON.stringify(posts.post)}</p>
        <Button onClick={callback} variant="special">
            تست
        </Button>
    </>)
}
export default TestPage;