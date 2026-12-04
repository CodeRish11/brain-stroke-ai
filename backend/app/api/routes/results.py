from fastapi import APIRouter, Request, HTTPException
from fastapi.responses import FileResponse
router = APIRouter(tags=["results"])
@router.get("/results")
def list_results(request: Request): return request.app.state.results.list()
@router.get("/results/{result_id}")
def get_result(result_id: str, request: Request):
    r = request.app.state.results.get(result_id)
    if not r: raise HTTPException(404, detail={"code":"not_found","message":"Result not found."})
    return r
@router.delete("/results/{result_id}")
def delete_result(result_id: str, request: Request):
    if not request.app.state.results.delete(result_id): raise HTTPException(404, detail={"code":"not_found","message":"Result not found."})
    return {"deleted": True}
@router.get("/results/{result_id}/visualization")
def visualization(result_id: str, request: Request):
    r = request.app.state.results.get(result_id)
    if not r or not r.get("visualization_reference"): raise HTTPException(404, detail={"code":"visualization_unavailable","message":"No visualization available for this result."})
    return FileResponse(r["visualization_reference"])
