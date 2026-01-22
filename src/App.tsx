import { Admin, List, Resource } from 'react-admin';
import { DatagridAG } from '@react-admin/ra-datagrid-ag';
import fakeDataProvider from 'ra-data-fakerest';

const dataProvider = fakeDataProvider(
    {
        users: [
            { id: 1, name: 'Alice', createdAt: '2024-01-03' },
            { id: 2, name: 'Bob', createdAt: '2024-01-01' },
            { id: 3, name: 'Charlie', createdAt: '2024-01-02' },
            { id: 4, name: 'Dina', createdAt: '2024-01-04' },
            { id: 5, name: 'Eli', createdAt: '2024-01-05' },
            { id: 6, name: 'Farah', createdAt: '2024-01-06' },
            { id: 7, name: 'Gabe', createdAt: '2024-01-07' },
            { id: 8, name: 'Hana', createdAt: '2024-01-08' },
            { id: 9, name: 'Ivy', createdAt: '2024-01-09' },
            { id: 10, name: 'Jules', createdAt: '2024-01-10' },
            { id: 11, name: 'Kai', createdAt: '2024-01-11' },
            { id: 12, name: 'Lena', createdAt: '2024-01-12' },
            { id: 13, name: 'Marco', createdAt: '2024-01-13' },
            { id: 14, name: 'Nina', createdAt: '2024-01-14' },
            { id: 15, name: 'Omar', createdAt: '2024-01-15' },
            { id: 16, name: 'Pia', createdAt: '2024-01-16' },
            { id: 17, name: 'Quinn', createdAt: '2024-01-17' },
            { id: 18, name: 'Raya', createdAt: '2024-01-18' },
            { id: 19, name: 'Soren', createdAt: '2024-01-19' },
            { id: 20, name: 'Tess', createdAt: '2024-01-20' },
        ],
    },
    true,
);

const defaultSort = { field: 'id', order: 'ASC' } as const;

const UserList = () => (
    <List sort={defaultSort} perPage={5}>
        <DatagridAG
            defaultSort={defaultSort}
            rowHeight={40}
            domLayout="autoHeight"
            defaultColDef={{
                sortable: true,
                resizable: true,
                filter: false,
                flex: 1,
            }}
            columnDefs={[
                {
                    field: 'name',
                    headerName: 'Name',
                    sortingOrder: ['asc', 'desc', null],
                },
                {
                    field: 'createdAt',
                    headerName: 'Created At',
                    sortingOrder: ['asc', 'desc', null],
                },
            ]}
        />
    </List>
);

const App = () => (
    <Admin dataProvider={dataProvider}>
        <Resource name="users" list={UserList} />
    </Admin>
);

export default App;
