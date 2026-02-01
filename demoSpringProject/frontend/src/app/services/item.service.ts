@Injectable({ providedIn: 'root' })
export class ItemService {
  api = 'http://localhost:8080/api/items';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any[]>(this.api);
  }

  save(item:any) {
    return this.http.post(this.api, item);
  }

  update(id:number, item:any) {
    return this.http.put(`${this.api}/${id}`, item);
  }

  delete(id:number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
