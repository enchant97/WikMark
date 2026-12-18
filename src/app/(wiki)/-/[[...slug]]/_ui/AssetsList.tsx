import { getAssetTree } from "@/lib/data/explore"
import Button from "@mui/material/Button";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import NextLink from "@/components/NextLink";
import Grid from "@mui/material/Grid";

function Item(props: {
  pageSlug: string,
  assetSlug: string,
}) {
  return (
    <Button
      variant={"outlined"}
      startIcon={<AttachFileIcon />}
      LinkComponent={NextLink}
      target={"_blank"}
      // TODO make proper helper func (this can generate in "//" links
      href={`/api/raw/${props.pageSlug}/${props.assetSlug}`}
    >{props.assetSlug}</Button>
  )
}

export default async function AssetsList(props: {
  pageSlug: string,
}) {
  const assetSlugs = await Array.fromAsync(getAssetTree(props.pageSlug))
  return (
    <Grid
      container
      spacing={2}
    >
      {assetSlugs.map(assetSlug => (
        <Item
          key={assetSlug}
          pageSlug={props.pageSlug}
          assetSlug={assetSlug}
        />
      ))}
    </Grid>
  )
}
