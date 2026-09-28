<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep all domain records in `src/data/mock` and expose them only through `dataSource` and TanStack Query hooks, so UI modules never own demo data.
- Target the documented Django REST API and fall back to in-memory demo data only for network, timeout, and 5xx failures.
