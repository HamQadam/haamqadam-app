import Icon from "@/components/atoms/Icon";

const LoadingComponent = ({message}: {message?: string}) => {
    return (
        <div className="flex items-center justify-center h-screen w-full">
            <div className="flex flex-col items-center">
                <Icon name="LoaderCircle" className="w-16 h-16 animate-spin text-primary" />
                <p className="mt-4 text-lg text-muted-foreground">{message ?? 'در حال بارگذاری اطلاعات...'}</p>
            </div>
        </div>
    );
};

export default LoadingComponent;