import Form from "next/form";
import { Suspense } from "react";
import { processRawQuery } from "@/app/(wiki)/search/_lib";
import { getSearchResults } from "@/lib/actions";
import SearchResults from "./_ui/SearchResults";
import SubmitBtn from "./_ui/SubmitBtn";

function TextInput({ name, defaultValue, required }: {
  name: string,
  defaultValue: string,
  required?: boolean,
}) {
  return (
    <input
      className="inputText"
      type="text"
      name={name}
      defaultValue={defaultValue}
      required={required}
    />
  )
}

export default async function SearchPage(props: PageProps<"/reader/search">) {
  const { q } = await props.searchParams
  const initialQuery = processRawQuery(q)
  const searchResults = async () => {
    if (!initialQuery) { return null }
    return await getSearchResults(initialQuery)
  }

  return (
    <>
      <h1>Search</h1>
      <Form action={"/reader/search"}>
        <label>Search Query
          <TextInput name="q" defaultValue={initialQuery} required />
        </label>
        <SubmitBtn />
      </Form>
      <Suspense><SearchResults searchResultsAction={searchResults()} /></Suspense>
    </>
  )
}
