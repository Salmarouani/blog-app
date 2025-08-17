export default function notFound(_req, res){
    res.status(404).json({
        data: null,
        error: { message: 'Route not found'}
    });
}