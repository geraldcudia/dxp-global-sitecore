Param (
    [switch] $pull,
    [switch] $push,
    [switch] $validate,
    [switch] $fix,
    [switch] $watch
)

if((-not $pull) -and (-not $push) -and (-not $validate) -and (-not $watch))
{
    Write-Host -ForegroundColor Yellow "Please use one of the following switches
        -pull : to pull latest changes from your local CM
        -push : to push latest changes into your local CM
        -validate : to validate the serialization on disk
        -watch : to watch for changes and pull from your local CM"
        
    return;

    if($fix -and (-not $validate))
    {
        Write-Host -ForegroundColor Red "Please use -validate option along with -fix as -fix works in combination with -validate."
    }
}

# Ensure the token is still valid if not refresh token
dotnet sitecore login

if($validate)
{
    if ($fix)
    {
        dotnet sitecore ser validate --fix
        return;
    }

    dotnet sitecore ser validate
    return;
}

if($push)
{
    dotnet sitecore ser push
    return;
}

if($pull)
{
    dotnet sitecore ser pull
    return;
}

if($watch)
{
    dotnet sitecore ser watch
    return;
}